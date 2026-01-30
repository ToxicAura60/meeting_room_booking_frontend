interface ListUserBookingsResponse {
  data?: {
    id: number
    name: string
    meeting_room_name: string
    purpose: string
    start_time: string
    end_time: string
  }[]
  message?: string
  status: "error" | "success"
}

interface listUserBookingsParams {
  accessToken: string
}

export async function listUserBookings({accessToken}: listUserBookingsParams): Promise<ListUserBookingsResponse> {
  try {
    const response = await fetch(`${process.env.API_URL}/user/booking`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${accessToken}`
      },
    });

    return await response.json() as ListUserBookingsResponse
  } catch (error) {
    return {
      status: "error",
      message: "Unknown error occured"
    }
  }
}