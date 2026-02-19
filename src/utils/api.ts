export const postRequest = async (
  url: string,
  body: any,
  options?: RequestInit
) => {
  try {
    console.log("POST to:", url);
    console.log("Body:", body);

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(options?.headers || {}),
      },
      body: JSON.stringify(body),
      ...options,
    });

    const text = await response.text();

    // Try parse JSON safely
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      data = text;
    }

    if (!response.ok) {
      console.log("Server Error:", data);
      throw new Error("Server responded with error");
    }

    console.log("Success:", data);

    return data;
  } catch (error) {
    console.log("Network/Post Error:", error);
    throw error;
  }
};
