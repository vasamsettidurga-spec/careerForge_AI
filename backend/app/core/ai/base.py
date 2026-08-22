from abc import ABC, abstractmethod
from typing import Dict, Any, Optional, List

class AIProvider(ABC):
    """
    Abstract AI Provider Interface.
    Decouples LLM implementations (Gemini, OpenAI, Claude, Mock)
    from core application services and feature agents.
    """

    @abstractmethod
    async def generate(self, prompt: str, system_instruction: Optional[str] = None, **kwargs) -> str:
        """Generate plain text output given a prompt."""
        pass

    @abstractmethod
    async def generate_structured(
        self, prompt: str, schema: Dict[str, Any], system_instruction: Optional[str] = None, **kwargs
    ) -> Dict[str, Any]:
        """Generate structured JSON output validated against a schema."""
        pass

    @abstractmethod
    async def embed(self, text: str) -> List[float]:
        """Generate vector embedding for a given text."""
        pass
