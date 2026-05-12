import { FaFacebookF } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io5";
import { FaLinkedinIn } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";




function Header() {
    return (
        <header>
            <div className='header_wrapper'>
                {/* Left Side: Social Icons */}
                <div className='social-group'>
                    <div className='icon-circle'>
                        <FaFacebookF size={14} />
                    </div>
                    <div className='icon-circle'>
                        <IoLogoInstagram size={14} />
                    </div>
                    <div className='icon-circle'>
                        <FaLinkedinIn size={14} />
                    </div>
                    <div className='icon-circle'>
                        <FaYoutube size={14} />
                    </div>
                </div>

                {/* Right Side: Contact Info */}
                <div className='contact-group'>
                    <div className='contact-item'>
                        <div className='icon-circle'>
                            <MdEmail size={14} />
                        </div>
                        <a href="mailto:support@nutrivox.com">support@nutrivox.com</a>
                    </div>

                    <div className='contact-item'>
                        <div className='icon-circle'>
                            <FaPhoneAlt size={12} />
                        </div>
                        <a href="tel:+12345678900">(+1) 234 567 8900</a>
                    </div>
                </div>
            </div>
        </header>
    )
}
export default Header
