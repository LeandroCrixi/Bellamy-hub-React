import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';

export function useTopics() {
    const [topics, setTopics] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchTopics() {
            setLoading(true);
            const { data, error } = await supabase.from('resources_topic').select('*');
            if (error) setError(error);
            setTopics(data || []);
            setLoading(false);
        }
        fetchTopics();
    }, []);

    return { topics, loading, error };
}

export function useTopicResources(topicTitle) {
    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!topicTitle) return;
        async function fetchResources() {
            setLoading(true);
            const { data, error } = await supabase
                .from('topic_media')
                .select(`resource_media(resource, url, mediaTypeId, textContent, media_type(id, media, media_icon, alt)), resources_topic(id, title)`)
                .eq('resources_topic.title', topicTitle)
                .not('resources_topic', 'is', null);
            if (error) setError(error);
            setResources(data || []);
            setLoading(false);
        }
        fetchResources();
    }, [topicTitle]);

    return { resources, loading, error };
}
