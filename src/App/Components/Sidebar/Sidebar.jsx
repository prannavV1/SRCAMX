import { Menu, X } from 'lucide-react';

const Sidebar = ({display,setDisplay,setStatenav}) => {
  return (
    <div>
      <div id="sidebar" >
        <div className="fixed top-4 left-4 z-50">
        <button
          onClick={() => setDisplay(!display)}
          className="p-2 bg-black text-white rounded-full shadow-lg hover:bg-gray-800 transition"
        >
          {display ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <div
        className={`fixed top-0 left-0 h-full w-60 bg-black text-white transform transition-transform duration-300 z-40
        ${display ? 'translate-x-0' : '-translate-x-full'} rounded-r-xl shadow-lg`}
      >
        <div className="p-6 mt-10">
          <h2 className="text-2xl font-semibold mb-6">Menu</h2>
          <nav className="flex flex-col gap-4">
            <button
              onClick={() => setStatenav("Dashboard")}
              className="p-2 px-4 rounded-lg hover:bg-gray-900 transition"
            >
              Dashboard
            </button>
            <button
              onClick={() => setStatenav("Downloads")}
              className="p-2 px-4 rounded-lg hover:bg-gray-900 transition"
            >
              Downloads
            </button>
            <button
              onClick={() => setStatenav("Documents")}
              className="p-2 px-4 rounded-lg hover:bg-gray-900 transition"
            >
              Documents
            </button>
            {/* <div className=" fixed left-0 bottom-0 w-full text-white">
              <UserInfo />
            </div> */}
          </nav>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Sidebar