import React, { useState } from 'react'

function Left({ task, setTask }) {

  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');

  function addTask(e) {
    e.preventDefault();

    let newTask = [...task];
    newTask.push({ title, detail });

    setTask(newTask);

    setTitle('');
    setDetail('');
  }

  return (
    <div className='w-1/4 h-190 bg-zinc-900 text-white p-7 border m-20 mt-22 rounded-4xl'>
      <h1 className='text-5xl font-bold mb-2'>QuickNote.</h1>
      <h3 className='mb-14 text-gray-400'>Clear your mind. Organize your day.</h3>

      <form className="flex flex-col gap-6 items-start"
        onSubmit={addTask}>

        <input
          className="border w-full h-16 px-4 py-2.5 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          placeholder="Enter Title"
        />

        <textarea
          className="border w-full px-4 py-2.5 rounded h-16"
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
          placeholder="Enter Details"
          required
        />

        <button className="bg-blue-600 text-white w-full h-16 rounded active:scale-95">
          Add Task
        </button>

      </form>
    </div>
  )
}

export default Left