import React from 'react'

function NoData({imgSrc="/image/nodata.png"}) {
  return (
    <div className="d-flex justify-content-center">
      <img src={imgSrc} alt="" />
    </div>
  )
}

export default NoData