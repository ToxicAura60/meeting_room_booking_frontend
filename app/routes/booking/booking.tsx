import { authContext } from "~/context/auth-context"
import { listUserBookings } from "~/services/user.service"
import type { Route } from "./+types/booking"
import { IoIosStar } from "react-icons/io";
import { IoArrowForward } from "react-icons/io5";
import DataTable, { type DataTableColumn } from "~/components/datatable";

export async function loader({context}: Route.LoaderArgs) {
  const auth = context.get(authContext)!
  const bookings = await listUserBookings({ accessToken: auth.accessToken })

  return {
    bookings
  }
}

export default function Index({loaderData}: Route.ComponentProps){

  const formatDate = (date: Date) => {
    const month = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
    return `${date.getDate()} ${month[date.getMonth()]} ${date.getFullYear()}`
  }

  const formatTime = (date: Date) => {
     return `${date.getHours().toString().padStart(2, "0")}:${date.getMinutes().toString().padStart(2, "0")}`
  }

  
  
  const columns: DataTableColumn[] = [
    {
      name: "name",
      selector: (item) => item.name,
      sortable: true,
      renderer: (item) => <b>{item.name}</b>
    },
    {
      name: "start time",
      selector: (item) => `${formatDate(new Date(item.start_time))} ${formatTime(new Date(item.start_time))}`
    },
    {
      name: "end time",
      selector: (item) => `${formatDate(new Date(item.end_time))} ${formatTime(new Date(item.end_time))}`
    },
     {
      name: "purpose",
      selector: (item) => item.purpose
    }
  ]

  return (
    <div className="bg-white rounded-xl ">
      <DataTable columns={columns} data={loaderData.bookings.data!}>
      
        <div className="text-center space-y-2">
          <img className="inline-block h-20" src="/images/sleeping_panda.png"/>
          <div className="text-2xl font-semibold">No data found</div>
        </div>
         

     
      </DataTable>
    </div>
    // <div className="space-y-6">
    //   {loaderData.bookings.data!.map((booking) => {
    //     return (
    //       <div className="flex">
    //         <div className="bg-stone-900 p-3 text-orange-200 w-[65%] border-r-4 border-dashed border-yellow-700">
    //           <div className="border-orange-300 border rounded-lg h-full">
    //             <div className="p-6">

    //               <div className="text-5xl uppercase font-semibold">{booking.meeting_room_name}</div>
    //               <div className="flex justify-center items-center gap-x-4">
                
    //                   <div className="text-lg">{formatDate(new Date(booking.start_time))} / {formatTime(new Date(booking.start_time))}</div>
    //                   <IoArrowForward/>
    //                   <div className="text-lg">{formatDate(new Date(booking.end_time))} / {formatTime(new Date(booking.end_time))}</div>
                      
    //               </div>
    //             </div>
    //             <div className="h-px bg-orange-300"></div>
    //           </div>
    //         </div>
    //         <div className="bg-yellow-700 p-3 text-white w-[35%]">
    //           <div className="border border-white p-6 rounded-lg h-full text-center space-y-2">
    //             <div>
    //               <div className="flex items-center gap-x-2 justify-center"><IoIosStar/><div className="text-lg font-light">MEETING ROOM</div><IoIosStar/></div>
    //               <div className="text-6xl text-center font-semibold">TICKET</div>
    //             </div>
    //             <div className="bg-white h-1"></div>
    //             <div>
    //               <div>Sistema Datapilar</div>
    //               <div className="flex items-center justify-center gap-x-2">
    //                 <IoIosStar/>
    //                 <img src="/images/barcode_white.png" className="block h-10"/>
    //                 <IoIosStar/>
    //               </div>
    //             </div>
    //           </div>
    //         </div>

    //       </div>
    //     )
    //   })}
    // </div>
  )

}