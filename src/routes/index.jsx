import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Home from '../pages/Home';
import Wrapper from '../components/Wrapper';
import { lazy, Suspense } from 'react';

const Contact = lazy(() => import('../pages/Contact'));

const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                {routes.map((item) => (
                    <Route
                        key={item.id}
                        path={item.path}
                        element={
                            item.noWrapper
                                ? item.component
                                : <Wrapper>{item.component}</Wrapper>
                        }
                    />
                ))}

                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />
            </Routes>
        </BrowserRouter>
    );
};

export default Router;

const routes = [
    {
        id: 'contact',
        path: '/contact',
        component: <Suspense fallback={<div className="min-h-screen bg-[#230655]" role="status" aria-label="Loading contact page" />}><Contact /></Suspense>,
    },
    {
        id: 0,
        path: '/',
        component: <Home />,
    },
];
