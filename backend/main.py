import os
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import httpx
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

app = FastAPI(title="AI English Learning Simulator Backend")

# Allow the React frontend at http://localhost:5173 to call this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Read secrets from environment variables (set in .env file)
NVIDIA_API_KEY = os.getenv("NVIDIA_API_KEY")
NVIDIA_MODEL = os.getenv("NVIDIA_MODEL")

NVIDIA_API_URL = "https://integrate.api.nvidia.com/v1/chat/completions"

# NVIDIA API keys must start with "nvapi-". Add it automatically if missing.
def _format_api_key(key: str | None) -> str | None:
    if key and not key.startswith("nvapi-"):
        return "nvapi-" + key
    return key


class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    reply: str


@app.get("/api/health")
def health_check():
    """Health check endpoint to verify the backend is running."""
    return {"status": "ok"}


@app.get("/")
def root():
    return {"message": "AI English Learning Simulator Backend is running"}


@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """
    Receive a user's message and return an AI English tutor reply.
    The AI acts as a friendly tutor for intermediate learners:
    - Corrects grammar gently
    - Suggests natural alternative sentences
    """
    # Validate input
    if not request.message or not request.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty")

    # Check that backend is configured (API key and model must be set in .env)
    if not NVIDIA_API_KEY:
        raise HTTPException(
            status_code=500,
            detail="Backend is not configured: NVIDIA_API_KEY is missing in .env",
        )
    if not NVIDIA_MODEL:
        raise HTTPException(
            status_code=500,
            detail="Backend is not configured: NVIDIA_MODEL is missing in .env",
        )
            # DEMO MODE - GRAMMAR CORRECTION
    if os.getenv("DEMO_MODE", "false").lower() == "true":
        user_text = request.message.strip()
        sentence = user_text.lower().rstrip(".!? ")

        grammar_rules = {
            "he go to school every day":
                ("He goes to school every day.",
                 "Use 'goes' with he, she, and it."),

            "she go to market":
                ("She goes to the market.",
                 "Use 'goes' with she. Use 'the' before this market reference."),

            "i is happy":
                ("I am happy.",
                 "Use 'am' with I."),

            "they was playing":
                ("They were playing.",
                 "Use 'were' with they."),

            "he don't like coffee":
                ("He doesn't like coffee.",
                 "Use 'doesn't' with he, she, and it."),

            "we has a car":
                ("We have a car.",
                 "Use 'have' with we."),
            "i am go to school":
                ("I am going to school.",
                 "Use 'am going' for an action happening now."),

            "she have a book":
                ("She has a book.",
                 "Use 'has' with she, he, and it."),

            "he are my friend":
                ("He is my friend.",
                 "Use 'is' with he, she, and it."),

            "i went to school yesterday":
                ("I went to school yesterday.",
                 "This sentence is already correct. Use 'went' for the past."),

            "she don't know":
                ("She doesn't know.",
                 "Use 'doesn't' with she."),

            "there is two books":
                ("There are two books.",
                 "Use 'are' with plural nouns."),

            "i have an apple":
                ("I have an apple.",
                 "This sentence is already correct. Use 'an' before a vowel sound."),
            "he have two brothers":
                ("He has two brothers.",
                 "Use 'has' with he."),

            "she are cooking":
                ("She is cooking.",
                 "Use 'is' with she."),

            "they is happy":
                ("They are happy.",
                 "Use 'are' with they."),

            "i doesn't understand":
                ("I don't understand.",
                 "Use 'don't' with I."),

            "we was late":
                ("We were late.",
                 "Use 'were' with we."),

            "he can sings":
                ("He can sing.",
                 "After 'can', use the base verb 'sing'."),

            "she go to school every day":
                ("She goes to school every day.",
                 "Use 'goes' with she.")
        }

        if sentence in grammar_rules:
            corrected, explanation = grammar_rules[sentence]

        else:
            corrected = user_text
            explanation = "No correction rule found yet."

            words = sentence.split()

            if len(words) >= 2:
                subject = words[0]
                verb = words[1]

                # GO / GOES
                if subject in ["he", "she", "it"] and verb == "go":
                    corrected = user_text.replace(words[1], "goes", 1)
                    explanation = "Use 'goes' with he, she, and it."

                elif subject in ["i", "we", "they", "you"] and verb == "goes":
                    corrected = user_text.replace(words[1], "go", 1)
                    explanation = "Use 'go' with I, we, they, and you."

                # HAVE / HAS
                elif subject in ["he", "she", "it"] and verb == "have":
                    corrected = user_text.replace(words[1], "has", 1)
                    explanation = "Use 'has' with he, she, and it."

                elif subject in ["i", "we", "they", "you"] and verb == "has":
                    corrected = user_text.replace(words[1], "have", 1)
                    explanation = "Use 'have' with I, we, they, and you."

                # IS / ARE
                elif subject in ["he", "she", "it"] and verb == "are":
                    corrected = user_text.replace(words[1], "is", 1)
                    explanation = "Use 'is' with he, she, and it."

                elif subject in ["we", "they", "you"] and verb == "is":
                    corrected = user_text.replace(words[1], "are", 1)
                    explanation = "Use 'are' with we, they, and you."

                # WAS / WERE
                elif subject in ["i", "he", "she", "it"] and verb == "were":
                    corrected = user_text.replace(words[1], "was", 1)
                    explanation = "Use 'was' with I, he, she, and it."

                elif subject in ["we", "they", "you"] and verb == "was":
                    corrected = user_text.replace(words[1], "were", 1)
                    explanation = "Use 'were' with we, they, and you."

                # DO / DOES
                elif subject in ["he", "she", "it"] and verb == "do":
                    corrected = user_text.replace(words[1], "does", 1)
                    explanation = "Use 'does' with he, she, and it."

                elif subject in ["i", "we", "they", "you"] and verb == "does":
                    corrected = user_text.replace(words[1], "do", 1)
                    explanation = "Use 'do' with I, we, they, and you."

                # DON'T / DOESN'T
                elif subject in ["he", "she", "it"] and verb == "don't":
                    corrected = user_text.replace(words[1], "doesn't", 1)
                    explanation = "Use 'doesn't' with he, she, and it."

                elif subject in ["i", "we", "they", "you"] and verb == "doesn't":
                    corrected = user_text.replace(words[1], "don't", 1)
                    explanation = "Use 'don't' with I, we, they, and you."

                # CAN + BASE VERB
                elif len(words) >= 3 and words[1] == "can":
                    if words[2].endswith("s") and words[2] != "is":
                        corrected = user_text.replace(words[2], words[2][:-1], 1)
                        explanation = "Use the base verb after 'can'."


        demo_reply = (
            f"Original: {user_text}\n"
            f"Corrected: {corrected}\n"
            f"Explanation: {explanation}\n"
            f"Alternative: {corrected}"
        )

        return ChatResponse(reply=demo_reply)
    # Build the messages for the NVIDIA API
    system_prompt = (
        "You are a friendly and patient English grammar tutor for intermediate learners. "
    "Read the user's sentence carefully. "
    "Identify grammar mistakes. "
    "Show the original sentence and the corrected sentence. "
    "Explain the grammar mistake in simple English. "
    "Give one natural alternative sentence. "
    "If the sentence is already correct, say so and explain briefly. "
    "Keep your reply short and encouraging."
    )

    messages = [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": request.message},
    ]

    payload = {
        "model": NVIDIA_MODEL,
        "messages": messages,
        "temperature": 0.7,
        "max_tokens": 500,
    }

    # Call NVIDIA Nemotron API
    formatted_key = _format_api_key(NVIDIA_API_KEY)
    headers = {
        "Authorization": f"Bearer {formatted_key}",
        "Content-Type": "application/json",
        "Accept": "application/json",
    }

    try:
        async with httpx.AsyncClient(timeout=30.0) as client:
            response = await client.post(
                NVIDIA_API_URL,
                headers=headers,
                json=payload,
            )

        if response.status_code != 200:
            # Log the actual NVIDIA status code for debugging (no secrets)
            print(f"[NVIDIA API] Received status {response.status_code} from {NVIDIA_API_URL}")
            # NVIDIA API returned an error — do not expose internal details to the user
            raise HTTPException(
                status_code=502,
                detail=f"AI service returned status {response.status_code}. Please check your API key and model ID.",
            )

        data = response.json()
        ai_reply = data["choices"][0]["message"]["content"]

        return ChatResponse(reply=ai_reply)

    except httpx.TimeoutException:
        raise HTTPException(
            status_code=504,
            detail="AI service took too long to respond. Please try again.",
        )
    except httpx.RequestError:
        raise HTTPException(
            status_code=502,
            detail="Could not connect to the AI service. Please try again later.",
        )
    except KeyError:
        raise HTTPException(
            status_code=502,
            detail="AI service returned an unexpected response. Please try again later.",
        )
    except HTTPException:
        # Re-raise HTTPExceptions so FastAPI handles them properly
        raise
    except Exception:
        # Catch-all for anything unexpected — do not expose internals
        raise HTTPException(
            status_code=500,
            detail="Something went wrong. Please try again later.",
        )
