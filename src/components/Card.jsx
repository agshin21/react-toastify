import { Minus, PackagePlus } from "lucide-react";

import { useState } from "react";

const Card = ({ user }) => {
  const [count, setCount] = useState(1);
  const [clicked, setClicked] = useState(false);

  const increment = () => {
    setCount(prevState => prevState === 100 ? 100 : prevState + 1)
  }

  const decrement = () => {
    setCount(prevState => prevState === 1 ? 1 : prevState - 1)
  }

  return (
    <div onClick={() => {
      setClicked(prevState => !prevState)
    }} className="flex max-w-[600px] w-full h-37 sm:h-40 md:h-66 bg-white rounded-xl overflow-hidden shadow-md">
      {/* <img className="w-33 h-37 sm:w-29 sm:h-40 md:h-66 md:w-47" src={plant.imageUrl} alt="" /> */}
      <div className="px-5 md:py-3">
        <h2 className={`font-bold text-zinc-500  sm:text-[16px] md:text-xl ${clicked ? "line-through" : ''}`}>{user.name}</h2>
        {/* <p className="text-[10px] sm:text-[12px] md:text-sm text-zinc-300">BY STUDIO AND FRIENDS</p> */}

        <p className="my-1.5 sm:my-2 md:my-5 mx-auto text-zinc-400 text-[10px] sm:text-[10px] md:text-sm">{user.email}</p>

        {/* <div className="flex gap-3 items-center">
          <div className="flex gap-3 font-semibold sm:text-[16px] md:text-xl">
            <button className="size-9 w-7 h-8 bg-red-700 text-white cursor-pointer" onClick={decrement}><Minus/></button>
            <p>{count}</p>
            <button className="size-9 w-7 h-8 bg-red-700 text-white cursor-pointer" onClick={increment}><PackagePlus/></button>
          </div>
          <button className="bg-emerald-200 text-white px-3 py-2 text-[10px] sm:text-[10px] md:text-[15px] sm:w-22 sm:h-10 md:w-27 md:h-13 rounded-full cursor-pointer">BUY ({plant.price * count}$)</button>
        </div> */}
      </div>
    </div>
  );
};

export default Card;
