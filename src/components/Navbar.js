import { CiSearch } from "react-icons/ci";

const Navbar = () => (
    <div className="w-[1109.5px] h-[88px] flex items-center border-b-[1px] border-b-[#F5F5F5] border-b-solid">
        <div className="w-[417px] h-[44px] bg-[#F5F5F5] flex items-center border-r-[6px] ml-[48.5px]">
            <CiSearch className="w-[22px] h-[22px] ml-[25px]" />
            <input type="search" className="h-[22px] w-[354px] ml-[16px] bg-transparent border-[0px] outline-none" placeholder="search for anything..." />
            <ul className="w-[120px] h-[24px] flex justify-between"></ul>
        </div>
    </div>
)

export default Navbar