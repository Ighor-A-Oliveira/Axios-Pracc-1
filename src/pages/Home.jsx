/* eslint-disable no-unused-vars */
//import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import blogFetch from '../axios/config';
import LinkButton from '../components/LinkButton';

export default function Home() {
  const [posts,setPosts] = useState([])

  async function getPosts(){
    try {
      const response = await blogFetch.get("/posts")
      const data = response.data;
      setPosts(data)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {

    getPosts()

  }
  ,[])

  return (
    <div>
      <h1 className='font-bold text-4xl uppercase mx-auto mb-[1.5rem] flex justify-center'>Ultimos Posts</h1>
      { 
        posts.length === 0 
        ? 
          <p>Carregando...</p>
        : 
          (posts.map((post) => (
            <div className='flex  flex-col mb-[1.5rem] pb-[1.5rem] border-b-neutral-400 border-b-[1px]' key={post.id}>
              <h2 className='font-bold text-3xl mb-[1rem] first-letter:capitalize'>{post.title}</h2>
              <p className='text-neutral-400 mb-[1rem]'>{post.body}</p>
              {/* <Link to={`/posts/${post.id}`} 
                className='bg-white text-neutral-900 border-white border-[1px] 
                            opacity-100 py-[.5rem] px-[1rem] rounded-[1rem] max-w-[100px] 
                            text-[18px] flex justify-center cursor-pointer hover:text-white hover:bg-neutral-900 transition duration-300 ease-in-out'
              >Ler Mais</Link> */}
              <LinkButton nextUrl={`/posts/${post.id}`}>
                Ler Mais
              </LinkButton>
            </div>
          )))
      }
    </div>
  )
}
