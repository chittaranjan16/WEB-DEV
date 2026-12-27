import React from 'react'

function Right({ task, setTask }) {
  
  // Optional delete function to remove a note by index
  function deleteTask(indexToDelete) {
    if (setTask) {
      setTask(task.filter((_, idx) => idx !== indexToDelete));
    }
  }

  return (
    <div className="w-full md:w-3/4 min-h-screen bg-black p-8 lg:p-12 border-t md:border-t-0 md:border flex flex-col">
      
      
      <div className="flex items-center gap-3.5 mb-5 mt-7 shrink-0">
        <h1 className="text-2xl lg:text-2xl font-extrabold tracking-tight text-white">
          Notes
        </h1>

        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400">
          {task.length} notes
        </span>
      </div>

     
      <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden flex flex-wrap gap-5 content-start pb-10">
        
        {task.length === 0 ? (
          <div className="w-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-neutral-800/50 rounded-3xl min-h-[280px]">
            <span className="text-4xl mb-3">📝</span>
            <p className="text-neutral-500 font-medium">Your board is empty. Add your first note!</p>
          </div>
        ) : (
          task.map((elem, index) => (
            <div 
              key={index} 
              className="group relative w-66 h-88 bg-[#FFF6D6] text-neutral-900 p-6 rounded-2xl shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-200 flex flex-col justify-between shrink-0"
            >
              
              <div className="overflow-hidden">
                <h2 className="text-xl font-bold tracking-tight mb-3 pr-4 leading-snug break-words text-neutral-950">
                  {elem.title || "Untitled Note"}
                </h2>
                <p className="text-sm text-neutral-700 leading-relaxed break-words whitespace-pre-wrap line-clamp-8">
                  {elem.detail}
                </p>
              </div>

             
              <div className="flex items-center justify-between pt-2 border-t border-[#EEDCA2]/60 mt-auto">
                <span className="text-[10px] font-semibold tracking-wider text-neutral-500 uppercase">
                  Note #{index + 1}
                </span>
                
                {setTask && (
                  <button
                    onClick={() => deleteTask(index)}
                    className="p-1.5 rounded-lg text-neutral-500 hover:text-red-600 hover:bg-[#F2E0A4] transition-colors cursor-pointer"
                    title="Delete Note"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Right