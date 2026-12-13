"use client";
import { useState } from "react";
import { FaCalendar } from "react-icons/fa6";
import Link from "next/link";

export default function Kanban() {
  const [columns, setColumns] = useState({
    todo:[
      { id: 1, text:"this is the first task" ,imgsrc:"https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/backgrounds/kanban-img-1.jpg",date:"24 July" , dev:"Design"}],
    inProgress:[{id:2, text:"Battle with fire", imgsrc:"https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/backgrounds/kanban-img-2.jpg",date:"24 July" , dev:"Design"},{id:3, text:"Battle with fire", imgsrc:"https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/backgrounds/kanban-img-2.jpg",date:"24 July" , dev:"Mobile"}],
    pending:[{id:4,text:"Redesign overview",imgsrc:"https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/backgrounds/my-card.jpg",date:"24 July" , dev:"UX stage"}],
    done:[{id:5,text:"interduce new navigation",imgsrc:"https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/backgrounds/profilebg.jpg",date:"24 July" , dev:"Research"}],
 
  });

  const [newTask, setNewTask] = useState("");
  const [editing, setEditing] = useState(null);
  const [dragging, setDragging] = useState(null);

  // Add new task
  const addTask = () => {
    if (!newTask.trim()) return;
    const task = { id: Date.now(), text: newTask };
    setColumns((prev) => ({
      ...prev,
      todo: [...prev.todo, task],
    }));
    setNewTask("");
  };

  // Edit existing task
  const editTask = (colKey, taskId, newText) => {
    setColumns((prev) => ({
      ...prev,
      [colKey]: prev[colKey].map((t) =>
        t.id === taskId ? { ...t, text: newText } : t
      ),
    }));
  };

  // Drag and drop handlers
  const handleDragStart = (task, fromCol) => {
    setDragging({ task, fromCol });
  };

  const handleDrop = (toCol) => {
    if (!dragging) return;
    setColumns((prev) => {
      const fromItems = prev[dragging.fromCol].filter(
        (t) => t.id !== dragging.task.id
      );
      const toItems = [...prev[toCol], dragging.task];
      return { ...prev, [dragging.fromCol]: fromItems, [toCol]: toItems };
    });
    setDragging(null);
  };

  const handleDragOver = (e) => e.preventDefault();

  return (
    <div>
       <div className="flex items-center justify-between p-[1rem] rounded-[20px] bg-[#223662]">
        <div>
          <h4 className="font-600 mb-3">Kanban</h4>
        
        <ol className="flex items-center  gap-[20px]">
          <li className="text-[#7c8fac]"><Link href="/">Home</Link></li>
          <li className="text-[#7c8fac]">Kanban</li>
        </ol>
        </div>
	    <div>
          {/* <img src="https://bootstrapdemos.adminmart.com/modernize/dist/assets/images/breadcrumb/ChatBc.png" alt="" width={200} height={100} /> */}
        </div>
	    </div>
      
      <div className="md:flex justify-between items-center my-[20px]" >
        <h4>Improving Work Processes</h4>
        <div className="md:flex justify-center ">
          <input
            className="p-[8px] text-[16px] w-[250px] bg-transparent text-[#fff] border border-[#373333]"
            value={newTask}
            placeholder="Add new List..."
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
          />
          <button className="w-[100px] text-[16px] p-[8px] text-[#fff] bg-[#5d87ff] border border-[#5d87ff]" onClick={addTask}>
            Add List
          </button>
          </div>
      </div>

      <div className="md:flex justify-around gap-[20px]">
        {Object.entries(columns).map(([colKey, tasks]) => (
          <div
            key={colKey}
            onDrop={() => handleDrop(colKey)}
            onDragOver={handleDragOver}
            className="bg-[#333f55] p-[10px] rounded-[20px]"
          >
            <h2 className="text-center pb-[8px] mb-[10px]">
              {/* {colKey.toUpperCase()} ({tasks.length})*/}
               {colKey.toUpperCase()} 
            </h2>
            {tasks.map((task) => (
              <div
                key={task.id}
                draggable
                onDragStart={() => handleDragStart(task, colKey)}
                className=" py-[10px] px-[10px] w-[200px] rounded-[20px]"
              >
                {editing?.id === task.id ? (
                  <input
                    autoFocus
                    defaultValue={task.text}
                    onBlur={(e) => {
                      editTask(colKey, task.id, e.target.value);
                      setEditing(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        editTask(colKey, task.id, e.target.value);
                        setEditing(null);
                      }
                    }}
                    className="w-[100%] p-[6px]"
                  />
                ) : (
                  <div onDoubleClick={() => setEditing(task)} className="bg-[#202936] p-[10px] rounded-[20px]" >
                    <span className="text-[1rem] mb-[10px] block">{task.text}</span>
                    <span className="mb-[10px] d-block">{task.para}</span>
		            <img src={task.imgsrc} alt="" width={200} height={200} className="h-[106px] w-[100%] rounded-[20px]"/>
                    <div className="flex justify-between mt-[10px]">
		                  <h6 className="flex text-[14px]"><FaCalendar className="mr-[4px]" />{task.date}</h6>
		                  <h6 className="text-[14px]">{task.dev}</h6>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

    </div>
  );
}
