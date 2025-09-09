export type ArcTimeLineItem = {
    time: React.ReactNode;
    steps: Array<{
        icon: React.ReactNode;
        content: React.ReactNode;
    }>;
}