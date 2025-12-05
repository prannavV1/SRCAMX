import Superuser from './Users/Superuser'
import Admin from './Users/Admin'
import User from './Users/User'

const Root = ({Role}) => {
  // useEffect(() => {
  //   console.log("Role:",Role);
  // },[])
  return (
    <div className=' p-10 pt-14' > 
      <div className=' flex justify-center w-[100%] h-[100%] ' >
        {Role === 1 && <Superuser/>}
        {Role === 2 && <Admin/>}
        {Role === 3 && <User/>} 
      </div>
    </div>
  )
}

export default Root