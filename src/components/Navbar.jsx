import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className='text-white bg-neutral-900 flex items-center justify-between py-[1rem] px-[2rem]'>
        <h2 className=''>
            <Link className='font-bold opacity-100' to={`/`}>Blog</Link>
        </h2>
        <ul className='flex gap-[1rem]'>
            <li className='opacity-70 transition-opacity hover:opacity-100'>
                <Link to={`/`}>
                    Home
                </Link>
            </li>
            <li className=''>
                <Link to={`/new`}
                    className='font-bold border-[1px] border-white py-[.5rem] px-[1rem] rounded-[1rem] opacity-100'
                >
                    Novo Post
                </Link>
            </li>
        </ul>
    </nav>
  )
}
