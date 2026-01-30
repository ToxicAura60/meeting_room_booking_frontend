// --------------------
// List Meeting Rooms
// --------------------
interface ListMeetingRoomsResponse {
  data?: {
    id: number
    name: string
  }[]
  message?: string
  status: "error" | "success"
}

interface ListMeetingRoomsParams {
  accessToken: string
}

export async function listMeetingRooms({accessToken}: ListMeetingRoomsParams): Promise<ListMeetingRoomsResponse> {
  try {
    const response = await fetch(`${process.env.API_URL}/meeting-room`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${accessToken}`
      },
    });

    return await response.json() as ListMeetingRoomsResponse
  } catch (error) {
    return {
      status: "error",
      message: "Unknown error occured"
    }
  }
}




// export async function listUserBookings({accessToken}: )

