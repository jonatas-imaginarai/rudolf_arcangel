import { Link } from "react-router-dom";
import logoImg from '../../assets/react.svg'
import BorderAvatar from "../shadcn-space/avatar/avatar-04";

export const HeaderCopy = () => {
    const signed = false;
    const loadingAuth = false;



    return (
        <div className='w-full flex items-center justify-center h-16 bg-white drop-shadow'>
            <header className="w-full flex items-center justify-between max-w-7xl">
                <Link to='/'>
                    <img
                        src={logoImg}
                        alt="Logo Rudolf" />
                </Link>

                {!loadingAuth && (
                    signed ? (
                        <Link to='/'>
                            <BorderAvatar />
                        </Link>
                    ) : (
                        <Link to='/login'>
                            <button className="border py-1 px-2 rounded-md cursor-pointer hover:bg-cyan-200 duration-150 ease-in-out">
                                Log In
                            </button>
                        </Link>
                    )
                )}
            </header>
        </div>
    )
}