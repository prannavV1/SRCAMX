import { useState } from "react";
// import Usercards from "../../Cards/Usercards";
import { Button } from 'primereact/button';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Dropdown } from "primereact/dropdown";
        
const Data = () => {
  const [users,setUsers] = useState([]);
  const [Roles,setRoles] = useState([]);
  const [roleId,setRoleId] = useState();
  const [roleName,setRoleName] = useState();
  const getAllusers = () => {
    fetch("http://localhost:8090/auth/get-all")
    .then((res) => res.json())
    .then((data) => {
      console.log(data);
      setUsers(data);
    })
  }
  const ActionButtons = (rowData) => {
    const [userRole,setUserRole] = useState();
    const Edit = () => {
      fetch(`http://localhost:8090/auth/update?id=${rowData.id}&roleId=${userRole}`, {
        method:"PUT",
        headers:{"Content-Type":"application/json"},
      })
      .then((res) => {
      if (res.ok) {
        console.log("Update successful");
        getAllusers();
      } else {
        console.error("Update failed");
      }
      })
      .catch(err => console.error(err));

    }
    const chooseRoles = [
      { value : 1 , role:"Superadmin"},
      { value : 2 , role:"Admin"},
      { value : 3 , role:"User"}
    ]
    return(
      <div className="flex items-center gap-3" >
          <Dropdown value={userRole} onChange={(e)=>setUserRole(e.target.value)} options={chooseRoles} optionLabel="role" optionValue="value" placeholder="select Role" className="w-40" />
          <div className="flex gap-2" >
            <Button className="bg-black rounded-full text-white w-10 h-10 flex items-center justify-center hover:bg-gray-700" icon="pi pi-pencil" onClick={Edit} />
            <Button className=" bg-black rounded-full text-white w-10 h-10 flex items-center justify-center hover:bg-gray-700" icon="pi pi-trash" />
          </div>
      </div>
    )
  }

  const roleButtons = (rowData) => {
    const DeleteRow  = () => {
      
    }
    return(
      <div className="flex items-center gap-3" >
          <div className="flex gap-2" >
            <Button className="bg-black rounded-full text-white w-10 h-10 flex items-center justify-center hover:bg-gray-700" icon="pi pi-pencil"  />
            <Button className=" bg-black rounded-full text-white w-10 h-10 flex items-center justify-center hover:bg-gray-700" icon="pi pi-trash" />
          </div>
      </div>
    )
  }

  const FetchRoles = () => {
    fetch("http://localhost:8090/meta/role")
    .then((res) => {
        return res.json()
    })
    .then((data) => {
        console.log(data)
        setRoles(data);
    })
  }

  const createRoles = () => {
    fetch("http://localhost:8090/meta/role" , {
        method:"POST",
        headers:{"Content-Type" : "application/json"},
        body:JSON.stringify({
            id:roleId,
            role_name:roleName
        })
    })
    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        FetchRoles();
    })
  }
  return (
    <div className="grid">
        <section className="scale-90 sm:scale-100 p-10 overflow-x-auto">
          <div className="shadow-lg rounded-lg px-10 py-8 overflow-x-visible">
            <DataTable className="p-datatable-sm" value={users} showGridlines stripedRows style={{minWidth:'50rem'}}  >
              <Column field="id" header="ID" sortable ></Column>
              <Column field="email" header="E-mail" sortable ></Column>
              <Column field="roleId" header="Role" sortable ></Column>
              <Column field="fullName" header="Name" sortable></Column>
              <Column header="Actions" body={ActionButtons} ></Column>
            </DataTable>
            <div className="mt-6 flex justify-center">
              <Button label="Get All Users" className="bg-black px-6 py-2 text-white hover:bg-gray-800 rounded-lg" onClick={getAllusers}/>
            </div>
          </div>
        </section>

        <section className="scale-90 sm:scale-100 p-10 overflow-x-auto ">
          <div className="shadow-lg rounded-lg px-10 py-8 ">
              <DataTable className="p-datatable-sm space-y-3 text-center overscroll-y-contain" value={Roles} stripedRows style={{minWidth:'50rem'}} >
                <Column field="id" header="ID" style={{minWidth:'15rem'}} sortable />
                <Column field="role_name" header="Roles" style={{minWidth:'15rem'}}sortable />
                <Column header="Actions" body={roleButtons} ></Column>
              </DataTable>
            <div className="mt-6 flex justify-center">
              <Button label="Get Roles" onClick={FetchRoles} className="bg-black px-6 py-2 text-white hover:bg-gray-800 rounded-lg"/>
            </div>
          </div>
        </section>
          
        <section className="scale-90 sm:scale-100 p-10 overflow-x-auto">
          <div className="shadow-lg rounded-lg px-10 py-8 space-y-4">
            <input type="number" onChange={(e) => setRoleId(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black" placeholder="Role ID" />
            <input type="text" onChange={(e) => setRoleName(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black" placeholder="Role Name"/>
            <div className="pt-2 flex justify-center">
              <Button label="Create Role" onClick={createRoles} className="bg-black px-6 py-2 text-white hover:bg-gray-800 rounded-lg"/>
            </div>
          </div>
        </section>
    </div>
  )
}
export default Data;