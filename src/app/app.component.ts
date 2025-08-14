import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'swaiperSlider';

  text_data = [
    {
      title: 'Elevate Your Home Entertainment!',
      subtitle: 'Discover the Latest In Smart TVs!',
      link: 'Womens Kimono Beach Cover Up',
      buttonText: 'Enrich Your Viewing Experience',
    },
    {
      title: 'Stay Connected with the Latest Smartphones!',
      subtitle: 'Explore Cutting-Edge Features with Powerful Performance',
      link: "Women's Lightweight 3/4 Sleeve",
      buttonText: 'Upgrade to Smart',
    },
    {
      title: 'Experience Superior Sound Quality!',
      subtitle: 'Branded Headphones & Earbuds for Every Occasion',
      link: "Urban CoCo Women's Lightweight",
      buttonText: 'Elevate Your Audio Experience',
    },
  ];

  ngAfterViewInit() {
    const swiper1 = new (window as any).Swiper('.my_swiper', {
      loop: true,
      pagination: {
        el: '.swiper_pagination',
        clickable: true,
      },
    });

    swiper1.on('slideChange', () => {
      const realIndex = swiper1.realIndex;
      document.getElementById('text_title')!.textContent =
        this.text_data[realIndex].title;
      document.getElementById('text_subtitle')!.textContent =
        this.text_data[realIndex].subtitle;
      document.getElementById('text_link')!.textContent =
        this.text_data[realIndex].link;
      document.getElementById('dynamic_button')!.textContent =
        this.text_data[realIndex].buttonText;
    });

    // SECOND CONTAINER
    const swiper = new (window as any).Swiper('.mySwiper', {
      slidesPerView: 4,
      spaceBetween: 20,
      loop: true,
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      pagination: {
        clickable: true,
      },
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      breakpoints: {
        0: {
          slidesPerView: 2,
          spaceBetween: 5,
        },
        769: {
          slidesPerView: 4,
          spaceBetween: 20,
        },
      },
    });
  }
}
