interface ListBookingsResponse {
  data?: {
    id: number
    meeting_room_id: number
    start_time: string
    end_time: string
  }[]
  message?: string
  status: "error" | "success"
}


interface listBookingsParams {
  accessToken: string
}

export async function listBookings({accessToken}: listBookingsParams): Promise<ListBookingsResponse> {
  try {
    const response = await fetch(`${process.env.API_URL}/booking`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${accessToken}`
      },
    });

    return await response.json() as ListBookingsResponse
  } catch (error) {
    return {
      status: "error",
      message: "Unknown error occured"
    }
  }
}

