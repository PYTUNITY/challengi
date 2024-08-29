import React, { useEffect, useState } from 'react'
import './puzzle.scss'
import { useTimer } from 'react-timer-hook';
import { useNavigate  } from 'react-router-dom';
interface Task{
    id:number,
    value:string,
    position:[i: number | null, j: number | null],
    type:string
}


export const Puzzle = () => {
    const navigate = useNavigate()
    const expiryTimestamp = new Date();
    expiryTimestamp.setSeconds(expiryTimestamp.getSeconds() + 20);
  
    const { seconds } = useTimer({
      expiryTimestamp,
      onExpire: () => {
        console.log('Timer expired');
        navigate('/'); 
      },
    });
    const [tasks,setTasks]=useState<Task[]>([
        {id:1,value:'./images/puzzle/1.jpg',position:[null,null],type:'task'},
        {id:2,value:'./images/puzzle/2.jpg',position:[null,null],type:'task'},
        {id:3,value:'./images/puzzle/3.jpg',position:[null,null],type:'task'},
        {id:4,value:'./images/puzzle/4.jpg',position:[null,null],type:'task'},
        {id:5,value:'./images/puzzle/5.jpg',position:[null,null],type:'task'},
        {id:6,value:'./images/puzzle/6.jpg',position:[null,null],type:'task'},
        {id:7,value:'./images/puzzle/7.jpg',position:[null,null],type:'task'},
        {id:8,value:'./images/puzzle/8.jpg',position:[null,null],type:'task'},
        {id:9,value:'./images/puzzle/9.jpg',position:[null,null],type:'task'},
        {id:10,value:'./images/puzzle/10.jpg',position:[null,null],type:'task'},
        {id:11,value:'./images/puzzle/11.jpg',position:[null,null],type:'task'},
        {id:12,value:'./images/puzzle/12.jpg',position:[null,null],type:'task'},
        {id:13,value:'./images/puzzle/13.jpg',position:[null,null],type:'task'},
        {id:14,value:'./images/puzzle/14.jpg',position:[null,null],type:'task'},
        {id:15,value:'./images/puzzle/15.jpg',position:[null,null],type:'task'},
        {id:16,value:'./images/puzzle/16.jpg',position:[null,null],type:'task'},
        {id:17,value:'./images/puzzle/17.jpg',position:[null,null],type:'task'},
        {id:18,value:'./images/puzzle/18.jpg',position:[null,null],type:'task'},
        {id:19,value:'./images/puzzle/19.jpg',position:[null,null],type:'task'},
        {id:20,value:'./images/puzzle/20.jpg',position:[null,null],type:'task'},
        {id:21,value:'./images/puzzle/21.jpg',position:[null,null],type:'task'},
        {id:22,value:'./images/puzzle/22.jpg',position:[null,null],type:'task'},
        {id:23,value:'./images/puzzle/23.jpg',position:[null,null],type:'task'},
        {id:24,value:'./images/puzzle/24.jpg',position:[null,null],type:'task'},
        {id:25,value:'./images/puzzle/25.jpg',position:[null,null],type:'task'},
    ])
    const [twoDtasks,setTwoDtasks] = useState<Task[][] | string[][]>([
        ["./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg"
        ]
        ,
        ["./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg"
        ]
        ,
        ["./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg"
        ]
        ,
        ["./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg"
        ]
        ,
        ["./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg",
            "./images/puzzle/blank.jpg"
        ]
        
    ])
    const handleDragStart = (e:React.DragEvent<HTMLDivElement>,id:number,type:string)=>{
        const dragData = {
            id:id,
            type:type
        }
        e.dataTransfer.setData("text/plain",JSON.stringify(dragData))
    }
    const handleTwoDDragStart = (e:React.DragEvent<HTMLDivElement>,i:number,j:number)=>{
        console.log(i)
        console.log(j)
        if(twoDtasks[i][j]!=""){
            const data = {
                task:twoDtasks[i][j],
                i:i,
                j:j
            }
            console.log('handleTwoDDragStart data',data)
            e.dataTransfer.setData("text/plain",JSON.stringify(data))
        }
        
        
    }
    const handleTwoDDragEnd = (e:React.DragEvent<HTMLDivElement>)=>{
        console.log('handleTwoDDragEnd')

    }
    const handleDragEnd = (e:React.DragEvent<HTMLDivElement>)=>{
        console.log('handleDragEnd')

    }
    const handleDrop = (e:React.DragEvent<HTMLDivElement>,i:number,j:number)=>{
        e.preventDefault()
        const dragData = e.dataTransfer.getData("text/plain");
        const data = JSON.parse(dragData) ;
        console.log('data:',data)
      console.log('i:',i)
      console.log('j:',j)
      
        const {id } = data;
         if(twoDtasks[i][j]!="" ){
            let objTask = twoDtasks[i][j]
            let row = data.i
            let col = data.j
            console.log('objTask id:',objTask.id)
            console.log('data',data)
            if(data.type == "task"){
                setTasks((prevTasks) => {
                    return prevTasks.map((task, idx) => {
                        if (task.id === objTask.id) {
                            console.log(task)
                            return { ...task, position: [null,null] }
                        }
                        return task;
                    });
                    
                });
                setTasks((prevTasks) => {
                    return prevTasks.map((task, idx) => {
                        if (task.id === data.id) {
                            console.log(task)
                            return { ...task, position: [i,j] }
                        }
                        return task;
                    });
                });
                setTwoDtasks((prevTasks) => {
                    const newTasks = [...prevTasks]
                    newTasks[i][j]  = {...tasks[id - 1],position:[i,j],type:'2Dtask'}
                    
                    return newTasks
                });
            }else{
                setTwoDtasks((prevTasks) => {
                    const newTasks = [...prevTasks]
                    const a = newTasks[i][j]
                    newTasks[i][j]  = newTasks[row][col]
                    newTasks[row][col] = a
                    return newTasks
                });
            }
            // if(objTask.type == '2Dtask'){
            
            // }
           
            console.log("full")
         }else{
            setTasks((prevTasks) => {
                return prevTasks.map((task, idx) => {
                    if (task.id === id) {
                        return { ...task, position: [i,j] }
                    }
                    return task;
                });
            });
       
            setTwoDtasks((prevTasks) => {
                const newTasks = [...prevTasks]
                newTasks[i][j]  = {...tasks[id - 1],position:[i,j],type:'2Dtask'}
                
                return newTasks
            });
         }
         
          
        
    }
    const handleDragOver = (e:React.DragEvent<HTMLDivElement>)=>{
        e.preventDefault()
        
    }
    console.log(twoDtasks)

    console.log(tasks)
   const renderTask = ()=>{
    return tasks
        .filter(task=>task.position[0]==null)
        .map((task)=>{
            return (
                <div 
                    key={task.id}
                    draggable
                    onDragStart={(e)=>handleDragStart(e,task.id,task.type)}
                    onDragEnd={(e)=>handleDragEnd(e)}
                    style={{border:"1px solid #000"}}
                >
                    <img src={task.value} style={{width:'70px',height:'70px'}} />
                </div>
            )
        })
   }
   useEffect(()=>{
    renderTask()
   },[tasks])
  return (
    <div className='mt-8'>
        <p className='mb-4 countdown_timer' style={{width:`${(seconds/20)*100}%`,height:'5px',backgroundColor:'rgba(33, 99, 200, 0.8509803922)',transition: 'all 0.5s'}}></p>

        <div  className="twoDarray board mb-4">
            {
                twoDtasks.map((item,i)=>{
                    
                  return  item.map((item,j)=>{
                        return (
                            <div className="item"
                                onDrop={(e)=>handleDrop(e,i,j)}
                                onDragOver={(e)=>handleDragOver(e)}
                                draggable
                                onDragStart={(e)=>handleTwoDDragStart(e,i,j)}
                                onDragEnd={(e)=>handleTwoDDragEnd(e)}
                            >
                                {typeof(item)=="string"?<img src={item} style={{width:'70px',height:'70px'}} />:<img src={item.value} style={{width:'70px',height:'70px'}} />}
                                
                            </div>
                        )
                    })
                })
            }
        </div>
        <div className="flex flex-wrap">
            {renderTask()}
        </div>
    </div>
  )

}
