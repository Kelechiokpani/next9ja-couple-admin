import type {AppProps} from 'next/app';
import type {Page} from '../types/types';
import React, {useRef} from 'react';
import {LayoutProvider} from '../layout/context/layoutcontext';
import 'primereact/resources/primereact.css';
import 'primeflex/primeflex.css';
import 'primeicons/primeicons.css';
import '../styles/layout/layout.scss';
import '../styles/demo/Demos.scss';
import {Toast} from "primereact/toast";
import {ApolloClient, ApolloProvider, DefaultOptions, from, HttpLink, InMemoryCache} from "@apollo/client";
import {onError} from "@apollo/client/link/error";
import "primereact/resources/primereact.css";
import "primeicons/primeicons.css";
import {useRouter} from "next/router";
import {NEXT_PUBLIC_API_URI} from "../components/helpers/env";
import {Router} from "next/router";
import NProgress from 'nprogress'
import 'react-toastify/dist/ReactToastify.css';


type Props = AppProps & {
    Component: Page;
    token: string | null;
};


Router.events.on('routeChangeStart', NProgress.start);
Router.events.on('routeChangeComplete', NProgress.done);
Router.events.on('routeChangeError', NProgress.done);


// MyApp.getInitialProps = async ({ Component, ctx }) => {
//
//     try {
//         const url =`${NEXT_PUBLIC_API_URI}/nnc-csrf-token-nnc`
//         const response = await axios.get(url, { withCredentials: true,  });
//         const { data } = response;
//
//         const cookies = setCookieParser.parse(response.headers['set-cookie'] || [], {
//             decodeValues: false // Do not decode values
//         });
//         let newCookie
//         if (ctx.res && cookies.length > 0) {
//             ctx.res.setHeader('Set-Cookie', cookies.map(cookie => {
//                 let cookieString = `${cookie.name}=${cookie.value}`;
//                 if (cookie.path) cookieString += `; Path=${cookie.path}`;
//                 if (cookie.expires) cookieString += `; Expires=${cookie.expires.toUTCString()}`;
//                 if (cookie.maxAge) cookieString += `; Max-Age=${cookie.maxAge}`;
//                 if (cookie.domain) cookieString += `; Domain=${cookie.domain}`;
//                 if (cookie.secure) cookieString += '; Secure';
//                 if (cookie.httpOnly) cookieString += '; HttpOnly';
//                 if (cookie.sameSite) cookieString += `; SameSite=${cookie.sameSite}`;
//                 const data = cookieString.replace(/[\n\r]/g, ''); // Remove any newline characters
//                if(cookie.name === "_csrf") {
//                    newCookie = cookie.value
//                }
//                 return data
//             }));
//         }
//
//         const pageProps = Component.getInitialProps ? await Component.getInitialProps(ctx) : {};
//         return {
//             pageProps: {
//                 ...pageProps,
//                 token: data?.csrfToken,
//                 // cookies:newCookie
//             },
//         };
//     } catch (error) {
//         console.error('Error fetching data:', error);
//         return {
//             pageProps: {
//                 userData: null,
//                 isAuth: false,
//                 token: null
//             }
//         };
//     }
// };


export default function MyApp({Component, pageProps, token}: Props) {
    const router = useRouter();
    const toast = useRef<Toast>(null);

    function getOperationNameFromOperation(operation: any): string | null {
        const operationName = operation.query.definitions[0].operation;
        if (!operationName) return null;
        return operationName as string;
    }

    const errorLink = onError(({graphQLErrors, operation}) => {
        const operationName = getOperationNameFromOperation(operation);
        if (graphQLErrors) {
            graphQLErrors.forEach(({message, locations, path, extensions}) => {
                console.log(message, "error")
                if (operationName === "mutation" && message === "Invalid or expired session, kindly login.") {
                    toast.current?.show({
                        severity: "info",
                        summary: "Error",
                        detail: message,
                    })
                    localStorage.setItem('redirectPath', router.asPath)
                    return router.push('/login')
                } else {
                    if (operationName === "mutation" && message !== "Invalid or expired session, kindly login.") {
                        toast.current?.show({
                            severity: "info",
                            summary: "Error",
                            detail: message,
                        });
                    }
                }
                if (operationName === "query" && message === "Invalid or expired session, kindly login.") {
                    localStorage.setItem('redirectPath', router.asPath);
                    return router.push(`/login?message=${message}`)
                }

            });
        }
    });

    const httpLink = new HttpLink({
        // uri: `http://localhost:9000/graphql`,
        uri: `${NEXT_PUBLIC_API_URI}/graphql`,
        credentials: "include",
        // headers: {
        //     'csrf-token':pageProps?.token,
        //     // _csrf: pageProps.cookies,
        // }
    });

    const client = new ApolloClient({
        cache: new InMemoryCache(),
        ssrMode: false,
        link: from([errorLink, httpLink]),
        credentials: "include",
        // defaultOptions: defaultOptions,
    });

    // if (!pageProps.token) {
    //     return <SystemErrorPage/>;
    // }

    return (
        <ApolloProvider client={client}>
            <Toast ref={toast}/>
            <LayoutProvider>
                {Component.getLayout ? (
                    <LayoutProvider>
                        {Component.getLayout(
                            <Component {...pageProps} />
                        )}
                    </LayoutProvider>
                ) : (
                    <LayoutProvider>
                        <Component {...pageProps} />
                    </LayoutProvider>
                )}
            </LayoutProvider>
        </ApolloProvider>
    );
}