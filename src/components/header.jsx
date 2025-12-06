import { memo } from 'react';
import './header.css';
import img1 from '../assets/heade.png';
const Header = () => {
  return (
   <>
   <header>
<img src={img1} alt="" />

<ul>
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>
        <li><a href="/servise">Servise</a></li>
  <li><a href="/">+998 77 715 97 76</a></li>
</ul>

   </header>




   
   </>
  );
};

export default memo(Header);