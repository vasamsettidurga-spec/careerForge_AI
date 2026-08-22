import json
from typing import Dict, Any, Optional, List
from app.core.ai.base import AIProvider
from app.core.config import settings

class ClaudeProvider(AIProvider):
    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or settings.ANTHROPIC_API_KEY

    async def generate(self, prompt: str, system_instruction: Optional[str] = None, **kwargs) -> str:
        from app.core.ai.mock import MockProvider
        return await MockProvider().generate(prompt, system_instruction, **kwargs)

    async def generate_structured(
        self, prompt: str, schema: Dict[str, Any], system_instruction: Optional[str] = None, **kwargs
    ) -> Dict[str, Any]:
        from app.core.ai.mock import MockProvider
        return await MockProvider().generate_structured(prompt, schema, system_instruction, **kwargs)

    async def embed(self, text: str) -> List[float]:
        from app.core.ai.mock import MockProvider
        return await MockProvider().embed(text)
