"""Select a coding agent and build its unattended stage command."""
import json
import os
import re
import shutil
import subprocess
from dataclasses import dataclass

from .common import ROOT, StageFail


# Each entry gives the menu label, executable setting, default executable and default model.
PROVIDERS = {
    'claude': ('Claude Code', 'claude', 'claude', 'opus'),
    'chatgpt': ('ChatGPT (Codex)', 'codex', 'codex', 'gpt-6.3-astra'),
    'antigravity': ('Google Antigravity', 'antigravity', 'agy', None),
}


def _json_object(text):
    try:
        result = json.loads(text)
    except ValueError:
        return {}
    return result if isinstance(result, dict) else {}


@dataclass(frozen=True)
class Agent:
    provider: str
    binary: str
    model: str

    @property
    def label(self):
        return PROVIDERS[self.provider][0]

    def command(self, prompt, settings):
        if self.provider == 'claude':
            allowed_tools = settings.get('allowed_tools', [
                'Bash(python3 *)', 'Bash(npx *)', 'Bash(node *)', 'Bash(ffmpeg *)', 'Bash(ffprobe *)',
            ])
            command = [self.binary, '-p', prompt, '--output-format', 'json', '--model', self.model,
                       '--permission-mode', settings.get('permission_mode', 'acceptEdits'),
                       '--permission-prompts', 'none']
            if allowed_tools:
                command.extend(['--allowedTools', *allowed_tools])
            return command
        if self.provider == 'chatgpt':
            return [self.binary, '--ask-for-approval', 'never', 'exec', '--sandbox', 'workspace-write',
                    '--skip-git-repo-check', '--json', '--model', self.model, prompt]
        return [self.binary, '-p', prompt, '--mode', 'auto', '--sandbox',
                '--output-format', 'json', '--model', self.model]

    def result_status(self, stdout):
        """Return the session ID and any failure reported inside stdout."""
        if self.provider == 'chatgpt':
            session_id = error = None
            for line in stdout.splitlines():
                event = _json_object(line)
                if event.get('type') == 'thread.started':
                    session_id = event.get('thread_id')
                if event.get('type') == 'turn.failed':
                    error = event.get('error') or 'Codex turn failed'
                    if isinstance(error, dict):
                        error = error.get('message') or str(error)
            return session_id, error

        result = _json_object(stdout)
        if self.provider == 'antigravity':
            status = result.get('status')
            error = (result.get('error') or status) if status and status != 'SUCCESS' else None
            return result.get('conversation_id'), error
        error = (result.get('result') or 'Claude Code reported an error') if result.get('is_error') else None
        return result.get('session_id'), error


def _antigravity_model(binary):
    try:
        catalog = subprocess.run([binary, 'models'], cwd=ROOT, stdin=subprocess.DEVNULL,
                                 capture_output=True, text=True, timeout=30)
    except (OSError, subprocess.TimeoutExpired) as error:
        raise StageFail(f'Could not list Antigravity models: {error}') from error

    models = re.findall(r'(?m)^[ \t]*(gemini-(\d+(?:\.\d+)*)(?:-[\w.-]+))(?=\s|$)', catalog.stdout)
    if catalog.returncode != 0 or not models:
        detail = (catalog.stderr or catalog.stdout).strip()[-600:]
        raise StageFail('Could not find an available Gemini model. Sign in with agy or pass '
                        f'--model with an ID from agy models. {detail}'.rstrip())

    versions = [tuple(int(part) for part in version.split('.')) for _, version in models]
    latest = max(versions)
    available = [model for (model, _), version in zip(models, versions) if version == latest]
    # Keep the CLI's order among models at the same version and use High where offered.
    return next((model for model in available if model.endswith('-high')), available[0])


def _provider_settings(provider, settings, model):
    _, binary_key, default_binary, default_model = PROVIDERS[provider]
    if provider == 'claude':
        default_model = settings.get('model') or default_model
    selected_model = model or settings.get('models', {}).get(provider) or default_model
    return settings.get(binary_key) or default_binary, selected_model


def resolve_agent(provider, settings, model=None):
    binary_name, selected_model = _provider_settings(provider, settings, model)
    binary = shutil.which(binary_name)
    if not binary:
        label = PROVIDERS[provider][0]
        raise StageFail(f'{label} requires {binary_name!r} on PATH. Install the CLI and sign in first.')
    binary = os.path.abspath(binary)
    if provider == 'antigravity' and not selected_model:
        selected_model = _antigravity_model(binary)
    return Agent(provider, binary, selected_model)


def pick_agent(settings, model=None):
    print('\nChoose an AI agent for this video generation run')
    choices = {}
    for number, provider in enumerate(PROVIDERS, start=1):
        label = PROVIDERS[provider][0]
        binary_name, selected_model = _provider_settings(provider, settings, model)
        available = '' if shutil.which(binary_name) else f' [{binary_name} missing]'
        print(f'  {number}. {label} · {selected_model or "latest available Gemini"}{available}')
        choices[str(number)] = provider
    print('  0. Cancel')
    while True:
        try:
            selection = input('Select agent (0 to cancel) ').strip()
        except (EOFError, KeyboardInterrupt):
            selection = '0'
        if selection == '0':
            raise SystemExit('Generation cancelled.')
        if selection not in choices:
            print('Enter a number from the menu.')
            continue
        try:
            return resolve_agent(choices[selection], settings, model)
        except StageFail as error:
            print(error)
