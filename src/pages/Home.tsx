import React from "react";
import { Avatar } from "src/components/Avatar";
import { SkillGraph } from "src/components/Graph/";
import "./page.css";

export const HomePage = () => {
    return (
        <React.Fragment>
            <div className="HomePage">
                <div className="separator"></div>
                <Avatar
                    url="wang"
                    hoverUrl="wang"
                    name="Yuan Wang"
                    intro="Tech, Mathematic, Minimalist"
                    linkedIn="https://www.linkedin.com/in/yuan-wang-/"
                    github="https://github.com/kuiyuanyuedui"
                    mail="yuanwang888888@gmail.com"
                    instagram="https://www.instagram.com/cali_no_bug/"
                />
                <div className="graph-separator"></div>
                <SkillGraph />
            </div>
        </React.Fragment>
    );
};

// https://raw.githubusercontent.com/Hui-Hwoo/odyssey/main/public/avatar-circle.png?token=GHSAT0AAAAAACGYVDFBYYBAMJECMBMY4LN2ZPTKG6A
