"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootReducerType } from "@/hooks/store";
import { fetchModels, updateModel } from "@/hooks/chatModels/controller";

const AdminModels = () => {
  const dispatch = useDispatch();
  const { models: fetchedModels, loading } = useSelector(
    (state: RootReducerType) => state.chatModels
  );

  const [enabledModels, setEnabledModels] = useState<{
    [key: string]: boolean;
  }>({});
  const [defaultModel, setDefaultModel] = useState<string | null>(null);

  useEffect(() => {
    dispatch(fetchModels() as any); // Fetch models on mount
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchModels() as any); // Fetch models on mount
  }, [dispatch]);

  useEffect(() => {
    // Populate enabled models and default model from fetched data
    const initialEnabledModels: { [key: string]: boolean } = {};
    const initialDefaultModel =
      fetchedModels.find((model) => model?.default)?.title || null;

    fetchedModels.forEach((model) => {
      initialEnabledModels[model?.title] = model?.enabled;
    });

    setEnabledModels(initialEnabledModels);
    setDefaultModel(initialDefaultModel);
  }, [fetchedModels]);

  const toggleModel = (title: string) => {
    const newEnabledState = !enabledModels[title];
    setEnabledModels((prev) => ({ ...prev, [title]: newEnabledState }));

    // Update model in the backend
    dispatch(
      updateModel({ title, enabled: newEnabledState, isDefault: false }) as any
    );
  };

  const handleSetDefault = (title: string) => {
    setDefaultModel(title); // This triggers the effect that updates the backend
    dispatch(updateModel({ title, enabled: true, isDefault: true }) as any)
        .then(() => {
          dispatch(fetchModels() as any);
        });
  };

  return (
    <div className="max-w-2xl mx-auto md:p-0 p-2 text-n-7 dark:text-n-2 rounded-xl dark:shadow-md">
      <div className="mr-auto text-h3 2xl:mr-0 md:mb-4 mb-6 md:text-h6">
      Select Your Preferred AI Model
             </div>
      <div className="space-y-4">
        {loading
          ? [1, 2, 3, 4, 5, 6].map((e) => (
              <div
                key={e}
                className="flex items-center justify-between p-4 border rounded-xl transition-all border-slate-300 animate-pulse bg-n-1 dark:bg-n-6 hover:dark:bg-n-5"
              >
                <div className="w-24 h-4 bg-gray-300 rounded-md"></div>{" "}
                {/* Title skeleton */}
                <div className="flex items-center gap-4">
                  {/* Toggle Skeleton */}
                  <div className="w-10 h-5 bg-gray-300 rounded-full"></div>

                  {/* Radio Skeleton */}
                  <div className="w-5 h-5 bg-gray-300 rounded-full"></div>
                </div>
              </div>
            ))
          : fetchedModels.map((model) => (
              <div
                key={model?._id}
                className={`flex items-center justify-between p-4 border rounded-xl transition-all ${
                  enabledModels[model?.title]
                    ? "dark:border-slate-300 border-n-7"
                    : "border-slate-300 dark:border-n-5"
                }`}
              >
                <div>
                  <p className="capitalize text-n-7 dark:text-n-2">
                  {model?.nickName || model?.title}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  {/* Toggle Switch */}
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={enabledModels[model?.title] || false}
                      onChange={() => toggleModel(model?.title)}
                    />
                    <div className="w-10 h-5 bg-gray-500 rounded-full peer-checked:bg-gray-900 dark:peer-checked:bg-n-2/50 peer-checked:after:translate-x-5 after:content-[''] after:absolute after:w-4 after:h-4 after:bg-white after:rounded-full after:top-1/2 after:-translate-y-1/2 after:left-1 after:transition-all"></div>
                  </label>

                  {/* Default Selection (Radio) */}
                  <input
                    type="radio"
                    name="defaultModel"
                    value={model?.title}
                    checked={defaultModel === model?.title}
                    onChange={() => handleSetDefault(model?.title)}
                    disabled={!enabledModels[model?.title]}
                    className="w-5 h-5 accent-gray-900 dark:accent-n-2 disabled:opacity-50 cursor-pointer"
                  />
                </div>
              </div>
            ))}
      </div>
    </div>
  );
};

export default AdminModels;
