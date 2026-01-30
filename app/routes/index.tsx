import { use, useEffect, useMemo, useState } from "react";
import type { Route } from "./+types/index";
import { IoIosArrowRoundForward } from "react-icons/io";
import { FaRegClock } from "react-icons/fa6";
import { listMeetingRooms } from "~/services/meeting-room.service";
import { authContext } from "~/context/auth-context";
import Calendar from "~/components/calendar/calendar";
import Textarea from "~/components/textarea";
import { RiPresentationLine } from "react-icons/ri";
import { Form } from "react-router";
import Alert from "~/components/alert";
import Input from "~/components/input";
import Select from "~/components/select";
import { listBookings } from "~/services/booking.service";
import { SlPencil } from "react-icons/sl"

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Book Meeting Room" },
  ];
}

export async function loader({context}: Route.LoaderArgs) {
  const auth = context.get(authContext)!
  const meetingRooms = await listMeetingRooms({ accessToken: auth.accessToken })
  const bookings = await listBookings({ accessToken: auth.accessToken })

  return {
    token: auth.accessToken,
    meeting_rooms: meetingRooms,
    bookings,
    user: {
      user_id: auth.userId,
      email: auth.email,
      first_name: auth.firstName,
      last_name: auth.lastName
    }
  }
}

export default function Home({loaderData, actionData}: Route.ComponentProps) { 
  const [startTime, setStartTime] = useState<string>()
  const [endTime, setEndTime] = useState<string>()
  const [modalOpen, setModalOpen] = useState(false)
  const [showAlert, setShowAlert] = useState(false)
  const [meetingRoomId, setMeetingRoomId] = useState<Number>()
  const [startDate, setStartDate] = useState<string>()

  useEffect(() => {
    if (actionData?.status === "success") {
      closeModal()
      setShowAlert(true)
    }
  }, [actionData])


  const timeSlots = useMemo(() => {
    if(startDate) {
      const start = new Date(`${startDate}T07:00:00.000`)
      const end = new Date(`${startDate}T17:00:00.000`)
      const intervalMinutes = 30

      const result: string[] = [];

      let current = new Date(start)

      while (current <= end) {
        result.push(`${current.getHours().toString().padStart(2, "0")}:${current.getMinutes().toString().padStart(2, "0")}`);
        current.setMinutes(current.getMinutes() + intervalMinutes);
      }

      return result;
    } 
    return []
    
  }, [startDate])

  const startTimeSlots = useMemo(() => {
    if(startDate) {
      const filtered = timeSlots.filter(time => 
        !loaderData.bookings.data!.some(booking => {
          return booking.meeting_room_id === meetingRoomId &&
            new Date(booking.start_time) >= new Date(`${startDate}T00:00:00.000`) &&
            new Date(booking.end_time) <= new Date(`${startDate}T23:59:59.999`) &&
            new Date(`${startDate}T${time}:00.000`) >= new Date(booking.start_time) &&
            new Date(`${startDate}T${time}:00.000`) < new Date(booking.end_time)
          })
      )
      return filtered
    }
    return []
  }, [timeSlots, startDate, meetingRoomId, loaderData.bookings.data])

  const endTimeSlots = useMemo(() => {
    if (startDate && startTime) {
      const filtered = timeSlots.filter(time => 
          new Date(`${startDate}T${startTime}:00.000`) < new Date(`${startDate}T${time}:00.000`) && !loaderData.bookings.data!.some(booking => {
          return booking.meeting_room_id === meetingRoomId &&
            new Date(booking.start_time) >= new Date(`${startDate}T00:00:00.000`) &&
            new Date(booking.end_time) <= new Date(`${startDate}T23:59:59.999`) &&
            new Date(`${startDate}T${time}:00.000`) > new Date(booking.start_time) &&
            new Date(`${startDate}T${time}:00.000`) <= new Date(booking.end_time)
        })
      )

      const result = []
      for (let i = 0; i < filtered.length; i++) {
        if (i === 0 || new Date(`${startDate}T${filtered[i]}:00.000`).getTime() === new Date(`${startDate}T${filtered[i-1]}:00.000`).getTime() + 30 * 60 * 1000) {
          result.push(filtered[i]);
        } else {
          break
        }
      }

      return result
    }
    return [] 
  }, [timeSlots, startDate, meetingRoomId, startTime, loaderData.bookings.data])

  useEffect(() => {
    if (startTimeSlots.length !== 0) {
      setStartTime(startTimeSlots[0])
    }
  }, [startTimeSlots])

   useEffect(() => {
    if (endTimeSlots.length !== 0) {
      setEndTime(endTimeSlots[0])
    }
  }, [endTimeSlots])

  const openModal = (date: string) => {
    setStartDate(date)
    setMeetingRoomId(loaderData.meeting_rooms.data![0].id)
    setModalOpen(true)
  }

  const closeModal = () => {
    setMeetingRoomId(undefined)
    setModalOpen(false)
    setStartDate(undefined)
    setStartTime(undefined)
    setEndTime(undefined)
  }

  return (
    <>
    {showAlert && <Alert onClose={() => setShowAlert(false)} color={actionData!.status}>{actionData!.message}</Alert>}
    {(modalOpen) && <div className="animate-in fade-in duration-500 fixed top-0 left-0 bg-black/50 w-screen h-screen flex items-center justify-center">
      <div className="bg-white dark:bg-gray-800 w-xl rounded-xl">
        <div className="border-b border-gray-300 dark:border-gray-950 py-3 font-semibold text-center">
          New booking
        </div>
        <div className="px-6">
          <Form method="post">
            <div className="py-6 border-b border-gray-200 dark:border-gray-950">
              <Input name="name" className="font-semibold bg-gray-100 dark:bg-gray-700 border-none" defaultValue={`${loaderData.user.first_name}'s Meeting`} errorMessage={actionData?.errors?.["name"]?.[0]}/>
            </div>
            <div className="py-6 border-b border-gray-200 dark:border-gray-950">
              <div className="flex items-center gap-x-4">
                <div className="flex items-center gap-x-2">
                  <div className="py-2"><FaRegClock/></div>
                  <Input type="date" name="date" inputSize="small" value={startDate}/>
                </div>
                <div className="flex items-center gap-x-2">
                  <Select selectSize="small" name="start_time" value={startTime} onChange={(e) => setStartTime(e.target.value)}>
                    {startTimeSlots
                      .map(startTime => {
                        return <option key={startTime} value={startTime}>{startTime}</option>
                      }
                    )}
                  </Select>
                  <IoIosArrowRoundForward className="shrink-0"/>
      
                  <Select selectSize="small" value={endTime} onChange={(e) => setEndTime(e.target.value)} name="end_time">
                    {endTimeSlots
                      .map(endTime => (
                        <option key={endTime} value={endTime}>{endTime}</option>
                      ))}
                  </Select>
                </div>
              </div>
            </div>
            <div className="py-6 border-b border-gray-200 dark:border-gray-950">
              <div className="flex items-center gap-x-2">
                <RiPresentationLine/>
                <Select selectSize="small" name="meeting_room_id" value={meetingRoomId?.toString()} onChange={(e) => setMeetingRoomId(Number(e.target.value))}>
                  {loaderData.meeting_rooms.data?.map(meetingRoom => (
                    <option key={meetingRoom.id} value={meetingRoom.id}>{meetingRoom.name}</option>
                  ))}
                </Select>
              </div>
            </div>
            <div className="py-6 border-b border-gray-200 dark:border-gray-950">
              <Textarea leading={<SlPencil/>} errorMessage={actionData?.errors?.["purpose"]?.[0]}/>
            </div>
            <div className="py-6">
              <div className="flex justify-end gap-x-2">
                <button className="border border-gray-300 p-2 rounded-lg text-sm" onClick={closeModal}>Cancel</button>
                <button className="text-sm bg-blue-500 p-2 text-white rounded-lg">Save</button>
              </div>
            </div>
          </Form>
        </div>
      </div>
    </div>}
    <Calendar onSelect={(date) => {openModal(date)}}/>
    </>
  )
  
}

interface CreateBookingResponse {
  status: "success" | "error";
  message?: string;
  errors?: {[key: string]: string[]}
}


export async function action({ request, context }: Route.ActionArgs): Promise<CreateBookingResponse> {
  const formData = await request.formData()
  const name = formData.get("name") as string
  const meetingRoomId = formData.get("meeting_room_id") as string
  const date = formData.get("date") as string
  const startTime = formData.get("start_time") as string
  const endTime = formData.get("end_time") as string
  const purpose = formData.get("purpose") as string

  const auth = context.get(authContext)!

  let response: Response
  try {
    response = await fetch(`${process.env.API_URL}/booking`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${auth.accessToken}`
      },
      body: JSON.stringify({
        name,
        meeting_room_id: Number(meetingRoomId),
        start_time: new Date(`${date}T${startTime}:00.000`).toISOString(),
        end_time: new Date(`${date}T${endTime}:00.000`).toISOString(),
        purpose,
      }),
    });
  } catch(error) {
    return {
      status: "error",
      message: "unknown error occurred",
    };
  }

  const data: CreateBookingResponse = await response.json()

  return data
}
