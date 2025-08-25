const SocialMedia =({url, title, icon})=>{
    return <a href={url} className="flex text-blue-500 hover:text-blue-800 mb-2" target="_blank">{icon} <span className="pl-2">{title}</span></a>
}

export default SocialMedia