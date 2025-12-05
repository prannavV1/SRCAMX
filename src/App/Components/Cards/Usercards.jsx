const Usercards = ({Users}) => {
  return (
    <div className="grid grid-cols-1 items-center md:grid-cols-2 lg:grid-cols-3" >
      {
        Users.map((user) => (
            <div className=" overflow-hidden flex-shrink bg-red-400 mx-5 rounded-xl p-10 text-center my-5"  key={user.id} >
                <p>{user.fullName}</p>
                <p>{user.email}</p>
            </div>                      
        ))
      }
    </div>
  )
}

export default Usercards