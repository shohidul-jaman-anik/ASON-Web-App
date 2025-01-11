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
            <div className="right-18 bottom-3 z-1 md:right-13">
                <button
                    className={`group relative w-10 h-10 outline-none before:absolute before:inset-0 before:bg-gradient-to-b before:from-[#9A77FF] before:to-[#735FFA] before:border before:border-primary-2 before:rounded-xl before:shadow-[inset_0_0_0_0.0625rem_rgba(255,255,255,0.5)] before:opacity-0 before:transition-all ${
                        visible ? "before:!opacity-100" : ""
                    }`}
                    onClick={() => setVisibleModal(true)}
                >
                    <Icon
                        className={`relative z-1 w-6 h-6 fill-n-7 transition-colors group-hover:fill-primary-4 dark:fill-n-2 ${
                            visible ? "!fill-n-1" : ""
                        }`}
                        name="add-circle-stroke"
                    />
                </button>
                <div
                    className={`absolute bottom-[calc(100%+1rem)] -right-4 w-80 p-6 bg-n-1 shadow-modal rounded-2xl invisible opacity-0 transition-opacity cursor-pointer md:-right-11 dark:bg-n-7 ${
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
                        <div className="mb-2 text-h4 md:text-h4">
                            Upload Attachment
                        </div>
                        
                    </div>
                </div>
            </Modal>
        </>
    );
};

export default AddFile;
