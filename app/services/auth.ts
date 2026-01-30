interface RefreshAccessTokenResponse {
  status: "success" | "error"
  accessToken?: string
  message?: string
}

export async function refreshAccessToken({refreshToken}: {refreshToken: string}): Promise<RefreshAccessTokenResponse> {
  var response: Response
  try {
    response = await fetch(`http://localhost:3000/auth/refresh`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        "refresh_token": refreshToken
      })
    })
  } catch (error) {
    return {
      status: "error",
      message: "Unknown error occured"
    }
  }
  
  const data: RefreshAccessTokenResponse = await response.json()

  return data
}
