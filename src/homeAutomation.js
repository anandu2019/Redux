import React from 'react'
import { toggleFan, toggleAc, toggleLight } from './deviceSlice'
import { useSelector, useDispatch } from 'react-redux'
function HomeAutomation() {
    const {fan, ac, light} = useSelector((state) => state.devices);
    const dispatch = useDispatch();
  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
  <h2>🏠 Home Automation Control</h2>
  <div><p>Light: {light ? "ON": "OFF"}</p>
  <button onClick={() => dispatch(toggleLight())}>ToggleLight</button>
  </div>
  <div><p>AC:{ac ? "ON": "OFF"}</p>
  <button onClick={() => dispatch(toggleAc())}>ToggleAC</button>
  </div>
  <div><p>Fan:{fan? "ON" :"OFF"}</p>
  <button onClick={() => dispatch(toggleFan())}>ToggleFan</button>
  </div>
</div>
  )
}

export default HomeAutomation