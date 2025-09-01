/* eslint-disable no-unused-vars */
import React from 'react'
import LinkButton from '../components/LinkButton'
import blogFetch from '../axios/config';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function NewPost() {
  const navigate = useNavigate()
  const [title, setTitle] = useState() 
  const [body, setBody] = useState() 

  async function createPost(e){
    e.preventDefault()
    /* this response is according to the API expected answer, it in that order, each APi has its own expected order */
    const post = {title, body, userId: 1}
    /* here we are using axios to send a request top add a post, alongside the post data */
    await blogFetch.post("/posts", {body: post,})
    navigate("/")
  }

  return (
    <div>
      <h2 className='flex justify-center items-center mb-[1rem]'>Inserir Novo Post:</h2>
      <form className="max-w-[500px] mx-auto w-[100%]" onSubmit={(e) => createPost(e)}>
        <div className='flex flex-col mb-[1rem]'>
          <label className='mb-[0.5rem]' htmlFor="title">Titulo:</label>
          <input 
            className='p-[0.5rem] rounded-[5px] border-0 outline-white outline-[1px]' 
            type="text" name='title' id='title' placeholder='Digite o titulo'
            onChange={(e) => setTitle(e.target.value)} 
            value={title}
          />
        </div>
        <div className='flex flex-col mb-[1rem]'>
          <label className='mb-[0.5rem]' htmlFor="body">Conteudo:</label>
          <textarea 
            className='p-[0.5rem] rounded-[5px] border-0 outline-white outline-[1px]' 
            type="text" name='body' id='body' placeholder='Digite o conteudo'
            onChange={(e) => setBody(e.target.value)} 
            value={body}
          />
        </div>
        
        <input type="submit" value="Criar Post" className='bg-white text-neutral-900 border-white border-[1px] 
                    opacity-100 py-[.5rem] px-[1rem] rounded-[1rem] max-w-[100px] 
                    text-[18px] flex justify-center cursor-pointer hover:text-white hover:bg-neutral-900 transition duration-300 ease-in-out'/>
        
      </form>
      
    </div>
  )
}
