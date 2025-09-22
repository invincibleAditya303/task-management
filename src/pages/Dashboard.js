import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"

const Dashboard = () => {
    return (
      <div className="w-[full] h-[1200px] bg-[#e7e8ea] flex justify-center items-center">
        <div className="w-[1440px] h-[932px] bg-[#ffffff] rounded-[30px] flex shadow-[0px_44px_84px_6px_rgba(216,217,219,1)]">
          <Sidebar />
          <div className="w-[1440px] h-[100%]">
            <Navbar />
            <h1 className="p-4 text-center text-yellow-300">Mobile App</h1>
          </div>
        </div>
      </div>
    )
}

export default Dashboard