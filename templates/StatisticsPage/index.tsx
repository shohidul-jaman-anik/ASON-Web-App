"use client";

import Layout from "@/components/Layout";
import Chat from "@/components/Chat";
import Question from "@/components/Question";
import PreviewPost from "@/components/PreviewPost";
import Answer from "@/components/Answer";
import Chart from "@/components/Chart";

import { statistics } from "@/mocks/statistics";

const StatisticsPage = () => {
    return (
        <Layout>
            <Chat background="/images/bg-4.jpg">
                <Question
                    content={
                        <>
                            Hey, I will give you a link to my Dribbble portfolio.
                            Your mission is to provide me with the stats of this
                            page:&nbsp;
                            <a
                                className="font-semibold text-primary-3 break-all"
                                href="https://dribbble.com/tranmautritam"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                https://dribbble.com/tranmautritam
                            </a>
                        </>
                    }
                >
                    <PreviewPost
                        title="Dribbble"
                        content="Tran Mau Tri Tam – Dribbble Porfile"
                        image="/images/dribbble-post-1.jpg"
                    />
                </Question>
                <Answer
                    content="These are the statistics for that Dribbble portfolio."
                    message="Generating answers for you…"
                >
                    <Chart className="-ml-7 py-6 md:py-3" items={statistics} />
                </Answer>
            </Chat>
        </Layout>
    );
};

export default StatisticsPage;
