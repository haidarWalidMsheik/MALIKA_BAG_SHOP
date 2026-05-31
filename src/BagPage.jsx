import { Link, useParams } from 'react-router-dom'
import { useState } from 'react'
import shoulder_bags_shoulder_bag_001 from './assets/hassan_bag_sorted/shoulder_bags/shoulder_bag_001.jpeg'
import shoulder_bags_shoulder_bag_003 from './assets/hassan_bag_sorted/shoulder_bags/shoulder_bag_003.jpeg'
import shoulder_bags_shoulder_bag_005 from './assets/hassan_bag_sorted/shoulder_bags/shoulder_bag_005.jpeg'
import shoulder_bags_shoulder_bag_007 from './assets/hassan_bag_sorted/shoulder_bags/shoulder_bag_007.jpeg'
import shoulder_bags_shoulder_bag_009 from './assets/hassan_bag_sorted/shoulder_bags/shoulder_bag_009.jpeg'
import shoulder_bags_shoulder_bag_011 from './assets/hassan_bag_sorted/shoulder_bags/shoulder_bag_011.jpeg'
import shoulder_bags_shoulder_bag_013 from './assets/hassan_bag_sorted/shoulder_bags/shoulder_bag_013.jpeg'
import handbags_handbag_001 from './assets/hassan_bag_sorted/handbags/handbag_001.jpeg'
import handbags_handbag_003 from './assets/hassan_bag_sorted/handbags/handbag_003.jpeg'
import handbags_handbag_005 from './assets/hassan_bag_sorted/handbags/handbag_005.jpeg'
import handbags_handbag_007 from './assets/hassan_bag_sorted/handbags/handbag_007.jpeg'
import handbags_handbag_009 from './assets/hassan_bag_sorted/handbags/handbag_009.jpeg'
import handbags_handbag_011 from './assets/hassan_bag_sorted/handbags/handbag_011.jpeg'
import handbags_handbag_012 from './assets/hassan_bag_sorted/handbags/handbag_012.jpeg'
import handbags_handbag_013 from './assets/hassan_bag_sorted/handbags/handbag_013.jpeg'
import clutch_pouch_clutch_pouch_002 from './assets/hassan_bag_sorted/clutch_pouch/clutch_pouch_002.jpeg'
import clutch_pouch_clutch_pouch_003 from './assets/hassan_bag_sorted/clutch_pouch/clutch_pouch_003.jpeg'
import clutch_pouch_clutch_pouch_005 from './assets/hassan_bag_sorted/clutch_pouch/clutch_pouch_005.jpeg'
import clutch_pouch_clutch_pouch_007 from './assets/hassan_bag_sorted/clutch_pouch/clutch_pouch_007.jpeg'
import clutch_pouch_clutch_pouch_009 from './assets/hassan_bag_sorted/clutch_pouch/clutch_pouch_009.jpeg'
import tote_large_bags_tote_bag_003 from './assets/hassan_bag_sorted/tote_large_bags/tote_bag_003.jpeg'
import tote_large_bags_tote_bag_005 from './assets/hassan_bag_sorted/tote_large_bags/tote_bag_005.jpeg'
import tote_large_bags_tote_bag_010 from './assets/hassan_bag_sorted/tote_large_bags/tote_bag_010.jpeg'
import tote_large_bags_tote_bag_011 from './assets/hassan_bag_sorted/tote_large_bags/tote_bag_011.jpeg'
import tote_large_bags_tote_bag_013 from './assets/hassan_bag_sorted/tote_large_bags/tote_bag_013.jpeg'
import mini_bags_mini_bag_001 from './assets/hassan_bag_sorted/mini_bags/mini_bag_001.jpeg'
import mini_bags_mini_bag_003 from './assets/hassan_bag_sorted/mini_bags/mini_bag_003.jpeg'
import mini_bags_mini_bag_005 from './assets/hassan_bag_sorted/mini_bags/mini_bag_005.jpeg'
import mini_bags_mini_bag_007 from './assets/hassan_bag_sorted/mini_bags/mini_bag_007.jpeg'
import lifestyle_posters_lifestyle_poster_001 from './assets/hassan_bag_sorted/lifestyle_posters/lifestyle_poster_001.jpeg'
import lifestyle_posters_lifestyle_poster_002 from './assets/hassan_bag_sorted/lifestyle_posters/lifestyle_poster_002.jpeg'
import lifestyle_posters_lifestyle_poster_003 from './assets/hassan_bag_sorted/lifestyle_posters/lifestyle_poster_003.jpeg'
import lifestyle_posters_lifestyle_poster_004 from './assets/hassan_bag_sorted/lifestyle_posters/lifestyle_poster_004.jpeg'
import lifestyle_posters_lifestyle_poster_005 from './assets/hassan_bag_sorted/lifestyle_posters/lifestyle_poster_005.jpeg'
import lifestyle_posters_lifestyle_poster_006 from './assets/hassan_bag_sorted/lifestyle_posters/lifestyle_poster_006.jpeg'
import lifestyle_posters_lifestyle_poster_007 from './assets/hassan_bag_sorted/lifestyle_posters/lifestyle_poster_007.jpeg'
import display_sets_display_set_001 from './assets/hassan_bag_sorted/display_sets/display_set_001.jpeg'
import display_sets_display_set_003 from './assets/hassan_bag_sorted/display_sets/display_set_003.jpeg'
import display_sets_display_set_005 from './assets/hassan_bag_sorted/display_sets/display_set_005.jpeg'
import display_sets_display_set_007 from './assets/hassan_bag_sorted/display_sets/display_set_007.jpeg'
import display_sets_display_set_009 from './assets/hassan_bag_sorted/display_sets/display_set_009.jpeg'
import display_sets_display_set_011 from './assets/hassan_bag_sorted/display_sets/display_set_011.jpeg'
import display_sets_display_set_013 from './assets/hassan_bag_sorted/display_sets/display_set_013.jpeg'
import display_sets_display_set_015 from './assets/hassan_bag_sorted/display_sets/display_set_015.jpeg'
import display_sets_display_set_017 from './assets/hassan_bag_sorted/display_sets/display_set_017.jpeg'
import display_sets_display_set_018 from './assets/hassan_bag_sorted/display_sets/display_set_018.jpeg'
import display_sets_display_set_019 from './assets/hassan_bag_sorted/display_sets/display_set_019.jpeg'
import display_sets_display_set_020 from './assets/hassan_bag_sorted/display_sets/display_set_020.jpeg'
import display_sets_display_set_022 from './assets/hassan_bag_sorted/display_sets/display_set_022.jpeg'
import display_sets_display_set_023 from './assets/hassan_bag_sorted/display_sets/display_set_023.jpeg'
import display_sets_display_set_024 from './assets/hassan_bag_sorted/display_sets/display_set_024.jpeg'
import display_sets_display_set_025 from './assets/hassan_bag_sorted/display_sets/display_set_025.jpeg'
import display_sets_display_set_026 from './assets/hassan_bag_sorted/display_sets/display_set_026.jpeg'
import display_sets_display_set_027 from './assets/hassan_bag_sorted/display_sets/display_set_027.jpeg'
import display_sets_display_set_028 from './assets/hassan_bag_sorted/display_sets/display_set_028.jpeg'
import display_sets_display_set_029 from './assets/hassan_bag_sorted/display_sets/display_set_029.jpeg'
import display_sets_display_set_031 from './assets/hassan_bag_sorted/display_sets/display_set_031.jpeg'
import display_sets_display_set_032 from './assets/hassan_bag_sorted/display_sets/display_set_032.jpeg'
import display_sets_display_set_033 from './assets/hassan_bag_sorted/display_sets/display_set_033.jpeg'

const phoneNumber = '96178721206'

const bags = {
  shoulder: { title: 'Shoulder Bags', items: [
      { id: 1, name: 'Shoulder Bag 1', image: shoulder_bags_shoulder_bag_001 },
      { id: 2, name: 'Shoulder Bag 2', image: shoulder_bags_shoulder_bag_003 },
      { id: 3, name: 'Shoulder Bag 3', image: shoulder_bags_shoulder_bag_005 },
      { id: 4, name: 'Shoulder Bag 4', image: shoulder_bags_shoulder_bag_007 },
      { id: 5, name: 'Shoulder Bag 5', image: shoulder_bags_shoulder_bag_009 },
      { id: 6, name: 'Shoulder Bag 6', image: shoulder_bags_shoulder_bag_011 },
      { id: 7, name: 'Shoulder Bag 7', image: shoulder_bags_shoulder_bag_013 }
  ] },
  hand: { title: 'Hand Bags', items: [
      { id: 1, name: 'Hand Bag 1', image: handbags_handbag_001 },
      { id: 2, name: 'Hand Bag 2', image: handbags_handbag_003 },
      { id: 3, name: 'Hand Bag 3', image: handbags_handbag_005 },
      { id: 4, name: 'Hand Bag 4', image: handbags_handbag_007 },
      { id: 5, name: 'Hand Bag 5', image: handbags_handbag_009 },
      { id: 6, name: 'Hand Bag 6', image: handbags_handbag_011 },
      { id: 7, name: 'Hand Bag 7', image: handbags_handbag_012 },
      { id: 8, name: 'Hand Bag 8', image: handbags_handbag_013 }
  ] },
  clutches: { title: 'Clutches Bags', items: [
      { id: 1, name: 'Clutch Bag 1', image: clutch_pouch_clutch_pouch_002 },
      { id: 2, name: 'Clutch Bag 2', image: clutch_pouch_clutch_pouch_003 },
      { id: 3, name: 'Clutch Bag 3', image: clutch_pouch_clutch_pouch_005 },
      { id: 4, name: 'Clutch Bag 4', image: clutch_pouch_clutch_pouch_007 },
      { id: 5, name: 'Clutch Bag 5', image: clutch_pouch_clutch_pouch_009 }
  ] },
  tote: { title: 'Tote Bags', items: [
      { id: 1, name: 'Tote Bag 1', image: tote_large_bags_tote_bag_003 },
      { id: 2, name: 'Tote Bag 2', image: tote_large_bags_tote_bag_005 },
      { id: 3, name: 'Tote Bag 3', image: tote_large_bags_tote_bag_010 },
      { id: 4, name: 'Tote Bag 4', image: tote_large_bags_tote_bag_011 },
      { id: 5, name: 'Tote Bag 5', image: tote_large_bags_tote_bag_013 }
  ] },
  mini: { title: 'Mini Bags', items: [
      { id: 1, name: 'Mini Bag 1', image: mini_bags_mini_bag_001 },
      { id: 2, name: 'Mini Bag 2', image: mini_bags_mini_bag_003 },
      { id: 3, name: 'Mini Bag 3', image: mini_bags_mini_bag_005 },
      { id: 4, name: 'Mini Bag 4', image: mini_bags_mini_bag_007 }
  ] },
  luxury: { title: 'Luxury Display', items: [
      { id: 1, name: 'Luxury Bag 1', image: lifestyle_posters_lifestyle_poster_001 },
      { id: 2, name: 'Luxury Bag 2', image: lifestyle_posters_lifestyle_poster_002 },
      { id: 3, name: 'Luxury Bag 3', image: lifestyle_posters_lifestyle_poster_003 },
      { id: 4, name: 'Luxury Bag 4', image: lifestyle_posters_lifestyle_poster_004 },
      { id: 5, name: 'Luxury Bag 5', image: lifestyle_posters_lifestyle_poster_005 },
      { id: 6, name: 'Luxury Bag 6', image: lifestyle_posters_lifestyle_poster_006 },
      { id: 7, name: 'Luxury Bag 7', image: lifestyle_posters_lifestyle_poster_007 }
  ] },
  sets: { title: 'Sets', items: [
      { id: 1, name: 'Bag Set 1', image: display_sets_display_set_001 },
      { id: 2, name: 'Bag Set 2', image: display_sets_display_set_003 },
      { id: 3, name: 'Bag Set 3', image: display_sets_display_set_005 },
      { id: 4, name: 'Bag Set 4', image: display_sets_display_set_007 },
      { id: 5, name: 'Bag Set 5', image: display_sets_display_set_009 },
      { id: 6, name: 'Bag Set 6', image: display_sets_display_set_011 },
      { id: 7, name: 'Bag Set 7', image: display_sets_display_set_013 },
      { id: 8, name: 'Bag Set 8', image: display_sets_display_set_015 },
      { id: 9, name: 'Bag Set 9', image: display_sets_display_set_017 },
      { id: 10, name: 'Bag Set 10', image: display_sets_display_set_018 },
      { id: 11, name: 'Bag Set 11', image: display_sets_display_set_019 },
      { id: 12, name: 'Bag Set 12', image: display_sets_display_set_020 },
      { id: 13, name: 'Bag Set 13', image: display_sets_display_set_022 },
      { id: 14, name: 'Bag Set 14', image: display_sets_display_set_023 },
      { id: 15, name: 'Bag Set 15', image: display_sets_display_set_024 },
      { id: 16, name: 'Bag Set 16', image: display_sets_display_set_025 },
      { id: 17, name: 'Bag Set 17', image: display_sets_display_set_026 },
      { id: 18, name: 'Bag Set 18', image: display_sets_display_set_027 },
      { id: 19, name: 'Bag Set 19', image: display_sets_display_set_028 },
      { id: 20, name: 'Bag Set 20', image: display_sets_display_set_029 },
      { id: 21, name: 'Bag Set 21', image: display_sets_display_set_031 },
      { id: 22, name: 'Bag Set 22', image: display_sets_display_set_032 },
      { id: 23, name: 'Bag Set 23', image: display_sets_display_set_033 }
  ] }
}

function BagPage({ user }) {
  const { type } = useParams()
  const page = bags[type] || bags.shoulder
  const [quantity, setQuantity] = useState({});

 function add(id) {
  setQuantity(old => ({ ...old, [id]: (old[id] || 1) + 1 }))
}

function mines(id) {
  setQuantity(old => ({ ...old, [id]: old[id] > 1 ? old[id] - 1 : 1 }))
}

function reset(id) {
  setQuantity(old => ({ ...old, [id]: 1 }))
}

  function sendWhatsApp(one) {
    const q = quantity[one.id] || 1
    const text = `Hello, my name is ${user.fullName}. I need ${q} from ${one.name} in ${page.title}.`
    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <div className="bagPage">
      <div className="title">
        <Link to="/">Home</Link>
        <a>{page.title}</a>
        <Link to="/menu">MENU</Link>
      </div>

      <div className="bagContainer">
        <h1>{page.title}</h1>

        <div className="box1">
          {page.items.map(one => (
            <div className="product" key={one.id}>
              <img className="item" src={one.image} alt={one.name} />
              <h2>{one.name}</h2>
              <p>Quantity: {quantity[one.id] || 1}</p>

              <div className="btns">
                <button onClick={() => add(one.id)}>Add +</button>
                <button onClick={() => mines(one.id)}>Mines -</button>
                <button onClick={() => reset(one.id)}>Reset</button>
              </div>

              <button className="send" onClick={() => sendWhatsApp(one)}>Send WhatsApp</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default BagPage
