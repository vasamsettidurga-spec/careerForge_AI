import json
from typing import Dict, Any, Optional, List
from app.core.ai.base import AIProvider
from app.core.config import settings

class GeminiProvider(AIProvider):
    """Google Gemini AI Provider Implementation."""

    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or settings.GEMINI_API_KEY
        if self.api_key:
            try:
                import google.generativeai as genai
                genai.configure(api_key=self.api_key)
                self.model = genai.GenerativeModel('gemini-1.5-flash')
            except Exception:
                self.model = None
        else:
            self.model = None

    async def generate(self, prompt: str, system_instruction: Optional[str] = None, **kwargs) -> str:
        if not self.model:
            from app.core.ai.mock import MockProvider
            return await MockProvider().generate(prompt, system_instruction, **kwargs)
        
        full_prompt = f"{system_instruction}\n\n{prompt}" if system_instruction else prompt
        response = self.model.generate_content(full_prompt)
        return response.text

    async def generate_structured(
        self, prompt: str, schema: Dict[str, Any], system_instruction: Optional[str] = None, **kwargs
    ) -> Dict[str, Any]:
        if not self.model:
            from app.core.ai.mock import MockProvider
            return await MockProvider().generate_structured(prompt, schema, system_instruction, **kwargs)
        
        structured_prompt = (
            f"{system_instruction or ''}\n\n"
            f"Prompt: {prompt}\n\n"
            f"You MUST respond ONLY with valid JSON matching this schema description:\n"
            f"{json.dumps(schema, indent=2)}\n"
            f"Do NOT include markdown formatting or extra text outside JSON."
        )
        response = self.model.generate_content(structured_prompt)
        text = response.text.strip().removeprefix("```json").removesuffix("```").strip()
        return json.loads(text)

    async def embed(self, text: str) -> List[float]:
        if not self.model:
            from app.core.ai.mock import MockProvider
            return await MockProvider().embed(text)
        
        import google.generativeai as genai
        result = genai.embed_content(model="models/embedding-001", content=text)
        return result['embedding']
