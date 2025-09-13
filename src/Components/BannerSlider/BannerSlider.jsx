import AwesomeSlider from 'react-awesome-slider';
import CoreStyles from 'react-awesome-slider/src/core/styles.scss';
import AnimationStyles from 'react-awesome-slider/src/styled/fold-out-animation/fold-out-animation.scss';
import slider1 from '../../Assets/Slider/5760_x_2000.webp'
import slider2 from '../../Assets/Slider/5760_x_2000_bf8849b9-4b16-43af-8a76-69d59bdd8db4.webp'
import slider3 from '../../Assets/Slider/Shake_Hand-Banner-5760-x-2000.webp'
import slider4 from '../../Assets/Slider/Shakehands-Banner-5760-X-2000.webp'
import slider5 from '../../Assets/Slider/Shakehands-Banner-7--5760X2000.webp'

const slider = (
    <AwesomeSlider
        animation="foldOutAnimation"
        cssModule={[CoreStyles, AnimationStyles]}
    >
        <div data-src={slider1} />
        <div data-src={slider2} />
        <div data-src={slider3} />
        <div data-src={slider4} />
        <div data-src={slider5} />
    </AwesomeSlider>
);