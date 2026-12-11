import React from 'react';
import { configure } from 'mobx';
import ReactDOM from 'react-dom/client';
import App from './app/App';
import './styles/index.scss';

configure({ isolateGlobalState: true });

class ScreenErrorCatcher extends React.Component<{ children: React.ReactNode }, { error: any }> {
    constructor(props: any) {
        super(props);
        this.state = { error: null };
    }
    static getDerivedStateFromError(error: any) {
        return { error };
    }
    render() {
        if (this.state.error) {
            return (
                <div style={{ padding: 30, color: 'red', fontFamily: 'monospace' }}>
                    <h2>Kosa Limegunduliwa:</h2>
                    <pre>{String(this.state.error?.stack || this.state.error)}</pre>
                </div>
            );
        }
        return this.props.children;
    }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
    <ScreenErrorCatcher>
        <App />
    </ScreenErrorCatcher>
);
