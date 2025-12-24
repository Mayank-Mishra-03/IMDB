"use client"
import axios from 'axios';
import { useState } from 'react';
import Image from 'next/image';
export default function Home() {
  const [film, setfilm] = useState("")
  const [list, setlist] = useState([])
  const [filmDetails, setfilmDetails] = useState({})
  const [isWindow, setisWindow] = useState(false)

  // IMPORTANT NOTE: while using NextJS you don't need to configure your dotenv file 
  // instead you need to add NEXT_PUBLIC prefix (eg. NEXT_PUBLIC_API) in your .env file
  const handleClick = async (e, film) => {
    if (e.key === "Enter") {
      await axios.get(`${process.env.NEXT_PUBLIC_API}&s=${film}`)
        .then(({ data }) => {
          console.log(data.Search)
          setlist(data.Search)
          setfilm("")
        })
        .catch(err => console.log(err));
    }
  }

  const handleFilmDetails = (id) => {
    axios.get(`${process.env.NEXT_PUBLIC_API}&i=${id}`)
    .then(({data}) => {
      console.log(data)
      setfilmDetails(data)
      setisWindow(true)
    })
    .catch(err => console.log(err))
  }


  return (
    <div className='bg-slate-600 max-w-5xl min-h-screen m-auto border-4 border-double rounded-xl flex flex-col items-center justify-start gap-7 font-serif p-6 relative'>
      <h1 className='text-5xl font-semibold text-white'>Hello IMDB</h1>
      <div className='w-full flex items-center justify-evenly'>
        <input type="text" placeholder='Enter movie name...'
          value={film}
          onChange={(e) => setfilm(e.target.value)}
          onKeyDown={(e) => handleClick(e, film)}
          className='border-2 py-2 px-5 rounded-sm w-[70%] bg-white outline-2 outline-blue-500'
        />
        {/* <button
          className='border-2 py-2 px-7 rounded-sm hover:bg-slate-400 bg-slate-600 font-medium text-white'
          onClick={() => handleClick(film)}
          disabled={film.length === 0}
        >Search</button> */}
      </div>
      <div className='grid grid-cols-4 px-20 gap-3'>
        {list !== undefined && list.map((film, pos) => {
          return (
            <div
              key={pos}
              className='bg-slate-800 hover:bg-slate-950 text-white flex flex-col items-center justify-center cursor-pointer border-2 border-blue-900 rounded-lg'
              onClick={() => handleFilmDetails(film.imdbID)}
            >

              {/*NOTE: while using Next Image you sometimes need to explicitly whilelist few URLs*/}
              <Image src={film.Poster} width={0} height={0} alt='movie-poster' className='h-[30vh] w-auto' />
              <div className='text-center'>{film.Title}</div>
              <div>{film.Year}</div>
            </div>
          )
        })}
      </div>
      {isWindow &&
        <div
          className='w-screen h-screen backdrop-blur-md flex items-center justify-center z-10 fixed top-0'
        >
          <div className='bg-green-900 relative w-[50vw] h-[90vh] rounded-lg border-4 border-double p-2'>
              <button className='absolute right-2 bg-red-600 hover:bg-red-800 p-1 rounded-sm' onClick={() => setisWindow(false)}>Close</button>
            <div className='flex gap-2.5 text-white'>
              <div><Image src={filmDetails.Poster} width={0} height={0} alt='movie-poster' className='h-[50vh] w-auto' /></div>
              <div className='flex flex-col text-lg w-[60%] gap-1.5'>
                <p className='text-3xl underline'>Title: {filmDetails.Title}</p>
                <p>Release: {filmDetails.Released}</p>
                <p>Genre: {filmDetails.Genre}</p>
                <p>Actors: {filmDetails.Actors}</p>
                <p>BoxOffice: {filmDetails.BoxOffice}</p>
                <p>Director: {filmDetails.Director}</p>
                <p>Language: {filmDetails.Language}</p>
                <p>Plot: {filmDetails.Plot}</p>
                <p>Writer(s): {filmDetails.Writer}</p>
                <p>IMDB rating: {filmDetails.imdbRating}</p>
                </div>
            </div>
          </div>
        </div>
      }
    </div>
  );
}
