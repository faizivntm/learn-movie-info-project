import {
    createRouter,
    ErrorComponent,
    RouterProvider,
} from '@tanstack/react-router'
import { routeTree } from './routeTree.gen'
import { MovieProvider } from './providers/MovieProvider'

const router = createRouter({
    routeTree,
    defaultErrorComponent: ({ error }) => <ErrorComponent error={error} />,
    defaultPendingComponent: () => (
        <div className="flex justify-center items-center h-screen">
            <h1>Loading data ...</h1>
        </div>
    ),
})

declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router
    }
}

function App() {
    return (
        <MovieProvider>
            <RouterProvider router={router} />
        </MovieProvider>
    )
}

export default App
