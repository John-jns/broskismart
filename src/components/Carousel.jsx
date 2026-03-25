import React from 'react'

const Carousel = () => {
  return (
      <section class="row">
            <div class="col-md-12">
                {/* <!-- a division containing carousel content --> */}
                <div class="carousel slide" data-bs-ride="carousel" id="mycarousel">
                    {/* <!-- inner division with images  --> */}
                    <div  class="carousel-inner">
                        {/* <!-- div with image 1 --> */}
                        <div class="carousel-item active">
                            <img src="images/trip5.jpeg" alt="slide1" style={{height:"500px"}} />
                        </div>
                        {/* <!-- div with image 2 --> */}
                        <div class="carousel-item">
                            <img src="images/trip1.jpeg" alt="slide2" style={{height:"500px"}} />
                        </div>
                        {/* <!-- div with image 3 --> */}
                         <div class="carousel-item">
                            <img src="images/trip3.jpeg" alt="slide3"style={{height:"500px"}} />
                         </div>
                         {/* <!-- div with image 4 --> */}
                          <div class="carousel-item">
                            <img src="images/trip4.jpeg" alt="slide4" style={{height:"500px"}}  />
                          </div>
                    </div>

                    {/* <!-- previous control  --> */}
                    <a href="#mycarousel" data-bs-slide="prev" class="carousel-control-prev">
                        <span class="carousel-control-prev-icon bg-warning"></span>
                    </a>

                    {/* <!-- next control  --> */}
                    <a href="#mycarousel" data-bs-slide="next" class="carousel-control-next">
                        <span class="carousel-control-next-icon bg-warning"></span>
                    </a>
                </div>
            </div>
        </section>
  )
}

export default Carousel