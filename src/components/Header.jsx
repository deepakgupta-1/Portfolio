import profile from '/profile.jpeg'
const Header=()=>{
   return <header className="bg-blue-600 text-white rounded-xl">
   <div className='flex justify-between items-center'>
    <div className='m-8'>
    <div className="font-bold text-3xl">Deepak Gupta</div>
    <div className="text-xl">Full Stack Developer</div>
    </div>
    <img className='rounded-full w-30 mx-4 my-2' src={profile} alt="" />
   </div>
   </header>
}
export default Header