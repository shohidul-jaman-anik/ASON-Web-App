import { useState } from "react";
import Icon from "@/components/Icon";
import Image from "@/components/Image";
import Modal from "@/components/Modal";

type AddFileProps = {};

const AddFile = ({}: AddFileProps) => {
    const [visible, setVisible] = useState<boolean>(false);
    const [visibleModal, setVisibleModal] = useState<boolean>(false);

    return (
        <>
            <div className="right-18 bottom-3 z-1 lg:right-13">
                <button
                    className={`group relative w-8 h-8 lg:w-6 lg:h-6 outline-none before:absolute before:inset-0 before:bg-gradient-to-b before:from-[#9A77FF] before:to-[#735FFA] before:border before:border-primary-2 before:rounded-xl before:shadow-[inset_0_0_0_0.0625rem_rgba(255,255,255,0.5)] before:opacity-0 before:transition-all rounded-full border border-n-4/50 hover:bg-n-2/50 dark:hover:bg-n-2/25 ${
                        visible ? "before:!opacity-100" : ""
                    }`}
                    onClick={() => setVisibleModal(true)}
                >
                    <Icon
                        className={`relative z-1 w-5 h-5 lg:w-4 lg:h-4 fill-n-7 transition-colors group-hover:fill-n-7 dark:fill-n-1 dark:group-hover:fill-n-1  ${
                            visible ? "!fill-n-1" : ""
                        }`}
                        name="plus"
                    />
                </button>
                <div
                    className={`absolute bottom-[calc(100%+1rem)] -right-4 w-80 p-6 bg-n-1 shadow-modal rounded-2xl invisible opacity-0 transition-opacity cursor-pointer lg:-right-11 dark:bg-n-7 ${
                        visible ? "!visible !opacity-100" : ""
                    }`}
                    onClick={() => setVisibleModal(true)}
                >
                    <div className="flex items-center mb-2 font-bold text-base-1 text-n-6 dark:text-n-1">
                        <div className="mr-3">
                            <Image
                                className="w-7"
                                src="/images/upload.svg"
                                width={28}
                                height={28}
                                alt=""
                            />
                        </div>
                        Upload a file
                    </div>
                    <div className="font-semibold text-small text-n-4">
                        <p>PNG, JPG, PDF, XML, CSV, ...</p>
                        <p>Maximum 5Gb</p>
                    </div>
                </div>
            </div>
            <Modal
                classWrap="max-w-[36.25rem] rounded-4xl bg-transparent"
                classButtonClose="hidden"
                visible={visibleModal}
                onClose={() => setVisibleModal(false)}
            >
                <div className="relative p-2 bg-black rounded-4xl">
                    <input className="absolute inset-0 opacity-0" type="file" />
                    <div className="px-6 py-16  border-n-1 rounded-[1.75rem] text-center text-white">
                        <div className="flex justify-center items-center w-16 h-16 mx-auto mb-8 bg-white rounded-full shadow-[0_1rem_2.5rem_-0.5rem_rgba(0,0,0,0.25)]">
                            <Icon className="w-8 h-8" name="upload" />
                        </div>
                        <div className="mb-2 text-h4 lg:text-h4">
                            Upload Attachment
                        </div>
                        
                    </div>
                </div>
            </Modal>
        </>
    );
};

export default AddFile;
