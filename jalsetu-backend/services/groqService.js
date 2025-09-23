import fetch from "cross-fetch";

const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

// Cache for recent responses to avoid duplicate API calls
const responseCache = new Map();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export async function generateResponse(query, options = {}) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return {
      text: "Groq API key is not set. Please configure GROQ_API_KEY in .env.",
      model: "groq-llm",
      meta: { mocked: true },
    };
  }

  // Check cache first for exact queries
  const cacheKey = query.toLowerCase().trim();
  const cached = responseCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    console.log('📦 Using cached response');
    return cached.response;
  }

  // Optimize model selection for speed
  const fastModel = "llama-3.1-8b-instant"; // Fastest model
  const model = process.env.GROQ_MODEL || fastModel;

  const body = {
    model,
    messages: [
      { 
        role: "system", 
        content: options.systemPrompt || "You are JalSetu AI, a groundwater intelligence assistant. Provide concise, helpful responses about water management, aquifers, and sustainable water practices."
      },
      { role: "user", content: query }
    ],
    temperature: 0.1, // Lower temperature for faster, more focused responses
    max_tokens: 500, // Limit response length for speed
    top_p: 0.9,
    stream: false
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

  try {
    console.log('🚀 Sending request to Groq...');
    const startTime = Date.now();

    const res = await fetch(GROQ_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(body),
      signal: controller.signal
    });

    clearTimeout(timeoutId);
    const responseTime = Date.now() - startTime;
    console.log(`⚡ Groq response received in ${responseTime}ms`);

    if (!res.ok) {
      const text = await res.text();
      console.error(`Groq API error: ${res.status} ${text}`);
      
      // Return a fallback response instead of throwing
      return {
        text: "I'm experiencing some technical difficulties. Please try asking your question again.",
        model: body.model,
        meta: { error: true, status: res.status },
      };
    }

    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content || "I couldn't generate a response. Please try again.";
    
    const response = {
      text: content,
      model: body.model,
      usage: data?.usage,
      responseTime
    };

    // Cache the response
    responseCache.set(cacheKey, {
      response,
      timestamp: Date.now()
    });

    // Clean old cache entries
    if (responseCache.size > 100) {
      const oldEntries = Array.from(responseCache.entries())
        .filter(([_, value]) => Date.now() - value.timestamp > CACHE_DURATION);
      oldEntries.forEach(([key]) => responseCache.delete(key));
    }

    return response;

  } catch (error) {
    clearTimeout(timeoutId);
    console.error('Groq API error:', error.message);
    
    if (error.name === 'AbortError') {
      return {
        text: "The request timed out. Please try asking a shorter question.",
        model: body.model,
        meta: { error: true, timeout: true },
      };
    }

    // Return fallback response instead of throwing
    return {
      text: "I'm currently unavailable. Please check your internet connection and try again.",
      model: body.model,
      meta: { error: true, networkError: true },
    };
  }
}


