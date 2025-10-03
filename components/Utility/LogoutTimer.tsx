import {useEffect, useState} from 'react';
import {useRouter} from 'next/router';

const LogoutTimer = ({durationInMinutes = 30}) => {
    const [seconds, setSeconds] = useState(durationInMinutes * 60);
    const router = useRouter();

    useEffect(() => {
        const timer = setInterval(() => {
            setSeconds((prevSeconds) => {
                if (prevSeconds > 0) {
                    return prevSeconds - 1;
                } else {
                    clearInterval(timer);
                    router.push('/login');
                    // Redirect to logout page when timer expires
                    return 0
                }
            });
        }, 1000);

        return () => clearInterval(timer);
    }, [router]);

    const displayTime = () => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
    };

    return (
        <div>
            {/*<p>Session expires in: {displayTime()}</p>*/}
            {/* You can customize the timer display as needed */}
        </div>
    );
};

export default LogoutTimer;
