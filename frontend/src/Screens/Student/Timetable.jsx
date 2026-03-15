import axios from "axios";
import React, { useEffect, useState } from "react";
import { FiDownload } from "react-icons/fi";
import Heading from "../../components/Heading";
import { useSelector } from "react-redux";
import { toast } from "react-hot-toast";
import TimeTableCard from "../../components/TimeTableCard";
import { baseApiURL } from "../../baseUrl";
const Timetable = () => {
  const [timetable, setTimetable] = useState([]);
  const userData = useSelector((state) => state.userData);

  useEffect(() => {
    const getTimetable = () => {
      const headers = {
        "Content-Type": "application/json",
      };
      axios
        .get(
          `${baseApiURL()}/timetable/getTimetable`,
          {
            headers: headers,
          }
        )
        .then((response) => {
          console.log();
          if (response.data.length !== 0) {
            setTimetable(response.data);
          }
        })
        .catch((error) => {
          toast.dismiss();
          console.log(error);
        });
    };
    userData && getTimetable();
  }, [userData, userData.category]);
  console.log(timetable);
  return (
    <div className="w-full mx-auto mt-10 flex justify-center items-start flex-col mb-10">
      <div className="flex justify-between items-center w-full">
        <Heading title={`Timetable of Societies`} />
      </div>
      {timetable.length !== 0 && 
        timetable.map((item,index)=>{
          return (<TimeTableCard key={index} item={item} />)
        })
      }
    </div>
  );
};

export default Timetable;
