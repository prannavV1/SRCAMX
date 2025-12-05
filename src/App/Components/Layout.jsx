import { useLocation } from "react-router-dom"
import Sidebar from "./Sidebar/Sidebar"
import { useState } from "react"
// import { Outlet } from "react-router-dom"
import Root from "./Dashboard/Root"
import Documents from "../Components/NavComponents/Documents"
import Downloads from "../Components/NavComponents/Downloads"

const Layout = () => {
  const location = useLocation();
  const role = location.state?.role;
  // useEffect(() => {
  //   console.log("role",role);
  // },[])
  const [visible,setVisible] = useState(false);
  const [statenav,setStatenav] = useState("Dashboard");
  return (
    <>
      <div>
        <Sidebar statenav={statenav} setStatenav={setStatenav} display={visible} setDisplay={setVisible} />
      </div>
      <div className=" bg-white h-screen" >
        {statenav === "Dashboard" && <Root Role={role} />}
        {statenav === "Downloads" && <Documents/>}
        {statenav === "Documents" && <Downloads/>}
      </div>
    </>
  )
}

export default Layout