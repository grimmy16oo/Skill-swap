import React, { use } from 'react'
import { NavLink } from 'react-router'
import { AuthContext } from '../provider/AuthProvider'

function Navbar() {
    const {user,logoutUser} = use(AuthContext)
    const handleLogout = () => {
        logoutUser()
        .then(() => {
            alert("log out succesfully")
        }).catch((error) => {
            // An error happened.
        });
    }
    const links = (
    <>
        <NavLink to={'/'}>Home</NavLink>
        <NavLink to={'/profile'}>My profile</NavLink>
        {
            user ? (<button onClick={handleLogout}>Log out</button> ):( 
                <>
                    <NavLink to={'/login'}>Log in</NavLink>
                    <NavLink to={'/register'}>Sign in</NavLink>
                </>
            )
        }
    </>
)
    return (
        <div className="navbar bg-base-100 flex justify-around min-w-11/12">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex="-1"
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 px-2 shadow">
                        {links}
                    </ul>
                </div>
                <a className="btn btn-ghost text-xl">Skill-swap</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-2 gap-4">
                    {links}
                </ul>
            </div>
        </div>
    )
}

export default Navbar