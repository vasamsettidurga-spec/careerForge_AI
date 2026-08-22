from app.core.ai.base import AIProvider
from app.core.ai.mock import MockProvider
from app.core.ai.gemini import GeminiProvider
from app.core.ai.openai import OpenAIProvider
from app.core.ai.claude import ClaudeProvider
from app.core.config import settings

def get_ai_provider() -> AIProvider:
    """
    Factory function returns the active AIProvider instance 
    based on settings.AI_PROVIDER configuration.
    """
    provider_name = settings.AI_PROVIDER.lower()
    
    if provider_name == "gemini" and settings.GEMINI_API_KEY:
        return GeminiProvider()
    elif provider_name == "openai" and settings.OPENAI_API_KEY:
        return OpenAIProvider()
    elif provider_name == "claude" and settings.ANTHROPIC_API_KEY:
        return ClaudeProvider()
    else:
        # Default fallback to deterministic MockProvider
        return MockProvider()
