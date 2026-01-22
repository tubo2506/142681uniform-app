
import { useState, useEffect } from 'react';
import { IconButton, Menu, MenuItem, ListItemIcon, ListItemText, Tooltip } from '@mui/material';
import TranslateIcon from '@mui/icons-material/Translate';
import CheckIcon from '@mui/icons-material/Check';
import { useTranslation } from 'react-i18next';

const SUPPORTED = [
    { code: 'vi', label: 'Tiếng Việt' },
    { code: 'en', label: 'English' }
] as const;

export default function LanguageMenu() {
    const { i18n } = useTranslation();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    // Lấy ngôn ngữ đã lưu (nếu có)
    useEffect(() => {
        const saved = localStorage.getItem('lang');
        if (saved && saved !== i18n.language) i18n.changeLanguage(saved);
    }, [i18n]);

    // Đồng bộ attribute lang
    useEffect(() => {
        const onChanged = (lng: string) => {
            localStorage.setItem('lang', lng);
            document.documentElement.setAttribute('lang', lng);
        };
        i18n.on('languageChanged', onChanged);
        return () => { i18n.off('languageChanged', onChanged); };
    }, [i18n]);

    const handlePick = async (code: string) => {
        await i18n.changeLanguage(code);
        setAnchorEl(null);
    };

    return (
        <>
            <Tooltip title="Language / Ngôn ngữ">
                <IconButton color="inherit" onClick={(e) => setAnchorEl(e.currentTarget)}>
                    <TranslateIcon />
                </IconButton>
            </Tooltip>
            <Menu anchorEl={anchorEl} open={open} onClose={() => setAnchorEl(null)}>
                {SUPPORTED.map(({ code, label }) => (
                    <MenuItem key={code} onClick={() => handlePick(code)} selected={i18n.language === code}>
                        <ListItemIcon>{i18n.language === code ? <CheckIcon fontSize="small" /> : null}</ListItemIcon>
                        <ListItemText>{label}</ListItemText>
                    </MenuItem>
                ))}
            </Menu>
        </>
    );
}
