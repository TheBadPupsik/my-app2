import { CardShow } from '../Card/Card';
import Myfooter from '../Myfooter/Myfooter';
import Myheader from '../Myheader/Myheader';
import Textarea from '../Textarea/Textarea';
import './Layout.css';

function Layout() {
  return (
    <div>
      <Myheader></Myheader>
      <CardShow></CardShow>
      <Textarea></Textarea>
      <Myfooter></Myfooter>
    </div>
  );
}

export default Layout;
