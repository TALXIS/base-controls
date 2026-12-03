const FIELD_MAPPING: IChecklistFieldMapping = {
    name: 'name',
    stackRank: 'stackrank',
    completed: 'completed',
}

//provider holds the launch plan, as the Data tab shows
const GridExample = () => <DatasetControl onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
    <DatasetControl.Body>
        <Checklist fieldMapping={FIELD_MAPPING} />
    </DatasetControl.Body>
</DatasetControl>
