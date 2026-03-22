import Card from "./components/Card"
import { useState } from "react";

const App = () => {
  //plant data, contains title, description, price, image url
  const plantData = [
    {
      title: "Harvest Vase",
      description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eos harum reiciendis porro iusto, est ipsam recusandae in qui doloremque inventore!",
      price: 78,
      imageUrl: "./src/assets/vase.jpg"
    },
    {
      title: "Flower Plant",
      description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eos harum reiciendis porro iusto, est ipsam recusandae in qui doloremque inventore!",
      price: 60,
      imageUrl: "./src/assets/vase.jpg"
    },
    {
      title: "Leafy Plant",
      description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eos harum reiciendis porro iusto, est ipsam recusandae in qui doloremque inventore!",
      price: 50,
      imageUrl: "./src/assets/vase.jpg"
    },
    {
      title: "Succulent Plant",
      description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eos harum reiciendis porro iusto, est ipsam recusandae in qui doloremque inventore!",
      price: 30,
      imageUrl: "./src/assets/vase.jpg"
    },
    {
      title: "Cactus Plant",
      description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eos harum reiciendis porro iusto, est ipsam recusandae in qui doloremque inventore!",
      price: 40,
      imageUrl: "./src/assets/vase.jpg"
    },
    {
      title: "Orchid Plant",
      description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eos harum reiciendis porro iusto, est ipsam recusandae in qui doloremque inventore!",
      price: 90,
      imageUrl: "./src/assets/vase.jpg"
    },
    {
      title: "Fern Plant",
      description: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eos harum reiciendis porro iusto, est ipsam recusandae in qui doloremque inventore!",
      price: 35,
      imageUrl: "./src/assets/vase.jpg"
    }
  ]

  return (
    <div className='w-full h-full bg-amber-50 grid sm:grid-cols-2 md:grid-cols-3 gap-3 p-5'>
    {
      plantData.map(plant => <Card plant={plant} />)
    }
    </div>
  )
}

export default App